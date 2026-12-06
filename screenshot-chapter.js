#!/usr/bin/env node
'use strict';

/**
 * Headless Chromium Visual QA Screenshotter for Skyline Lab.
 * Usage: node screenshot-chapter.js <chapter_num> [out_dir]
 *
 * 1. Serves the workspace over local HTTP on an ephemeral port.
 * 2. Launches headless Chromium (Remotion's bundled shell, Chrome, or Edge).
 * 3. Fails if any uncaught runtime JS error occurs on page load.
 * 4. Captures clipped PNGs of #ch<N> and #example-ch<N> (plus modal preview).
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');
const { spawn } = require('child_process');

const ROOT = __dirname;
const chNum = Number(process.argv[2] || 1);
const outDir = path.resolve(ROOT, process.argv[3] || `assets/qa_web_ch${chNum}`);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.json': 'application/json',
};

function findBrowser() {
  const remotionRoot = path.join(ROOT, `chapter${chNum}-video`, 'node_modules', '.remotion');
  const candidates = [];

  if (fs.existsSync(remotionRoot)) {
    const stack = [remotionRoot];
    while (stack.length) {
      const dir = stack.pop();
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) stack.push(full);
        else if (entry.name === 'chrome-headless-shell.exe') candidates.push(full);
      }
    }
  }

  candidates.push(
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
  );

  for (const p of candidates) {
    if (p && fs.existsSync(p)) return p;
  }
  throw new Error('No headless Chromium/Chrome/Edge executable found.');
}

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const fullPath = path.resolve(ROOT, rel);
      if (!fullPath.startsWith(ROOT) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function launchBrowser(exePath, userDataDir) {
  return new Promise((resolve, reject) => {
    const args = [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      '--window-size=1280,900',
      'about:blank',
    ];
    const proc = spawn(exePath, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let stderr = '';
    const timer = setTimeout(() => {
      proc.kill();
      reject(new Error('Timed out waiting for DevTools WebSocket URL:\n' + stderr));
    }, 15000);

    function onData(chunk) {
      stderr += chunk.toString();
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve({ proc, wsUrl: m[1] });
      }
    }
    proc.stderr.on('data', onData);
    proc.stdout.on('data', onData);
    proc.on('error', (err) => { clearTimeout(timer); reject(err); });
  });
}

async function getPageWsUrl(browserWsUrl) {
  const u = new URL(browserWsUrl);
  const res = await fetch(`http://127.0.0.1:${u.port}/json/list`);
  const targets = await res.json();
  const page = targets.find((t) => t.type === 'page') || targets[0];
  if (!page || !page.webSocketDebuggerUrl) {
    throw new Error('No page target found in DevTools /json/list');
  }
  return page.webSocketDebuggerUrl;
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }
  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    try { this.ws.close(); } catch (_) {}
  }
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const browserExe = findBrowser();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'skyline-qa-'));
  const { server, port } = await startStaticServer();
  let proc = null;
  let client = null;

  try {
    const launched = await launchBrowser(browserExe, userDataDir);
    proc = launched.proc;
    const pageWsUrl = await getPageWsUrl(launched.wsUrl);
    client = new CDPClient(pageWsUrl);
    await client.connect();

    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1280,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html` });
    await new Promise((r) => setTimeout(r, 1500));

    // Check for any uncaught runtime JS exceptions
    const exceptions = client.events.filter((e) => e.method === 'Runtime.exceptionThrown');
    if (exceptions.length > 0) {
      throw new Error('Uncaught browser JS exception(s): ' + JSON.stringify(exceptions, null, 2));
    }

    // Force all .reveal sections visible without transition delay
    await client.send('Runtime.evaluate', {
      expression: `(() => {
        document.querySelectorAll('.reveal').forEach(el => {
          el.style.transition = 'none';
          el.classList.add('visible');
        });
      })()`,
    });
    await new Promise((r) => setTimeout(r, 200));

    // Measure target bounding boxes
    const evalRes = await client.send('Runtime.evaluate', {
      returnByValue: true,
      expression: `(() => {
        const getBox = (sel, maxH) => {
          const raw = document.querySelector(sel);
          if (!raw) return null;
          const el = (raw.getBoundingClientRect().height < 10 && raw.firstElementChild) ? raw.firstElementChild : raw;
          const r = el.getBoundingClientRect();
          if (r.width < 1 || r.height < 1) return null;
          return {
            x: Math.max(0, Math.floor(r.left + window.scrollX)),
            y: Math.max(0, Math.floor(r.top + window.scrollY)),
            width: Math.min(1280, Math.ceil(r.width)),
            height: Math.min(maxH, Math.ceil(r.height)),
          };
        };
        return {
          section: getBox('#ch${chNum}', 1100),
          example: getBox('#example-ch${chNum}', 900),
        };
      })()`,
    });

    const boxes = evalRes.result.value;
    if (!boxes || !boxes.section) {
      throw new Error(`Section #ch${chNum} not found in index.html`);
    }

    const targets = [
      { name: `ch${chNum}-section.png`, box: boxes.section },
      ...(boxes.example ? [{ name: `ch${chNum}-example.png`, box: boxes.example }] : []),
    ];

    for (const t of targets) {
      const shot = await client.send('Page.captureScreenshot', {
        format: 'png',
        captureBeyondViewport: true,
        clip: {
          x: t.box.x,
          y: t.box.y,
          width: t.box.width,
          height: t.box.height,
          scale: 1,
        },
      });
      const outPath = path.join(outDir, t.name);
      fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
      console.log('SAVED:', outPath);
    }

    console.log(`OK: Zero uncaught JS errors; captured ${targets.length} screenshot(s) for Chapter ${chNum}.`);
  } finally {
    if (client) client.close();
    if (proc) {
      try { proc.kill(); } catch (_) {}
    }
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_) {}
  }
}

main().catch((err) => {
  console.error('FAIL:', err.message || err);
  process.exit(1);
});
