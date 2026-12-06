#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = __dirname;
const INDEX_PATH = path.join(ROOT, 'index.html');
const JS_DIR = path.join(ROOT, 'js');

let failed = false;

function fail(msg) {
  console.error('FAIL:', msg);
  failed = true;
}

function pass(msg) {
  console.log('OK:  ', msg);
}

// 1. Duplicate ID check & stray inline video-showcase check in index.html
const html = fs.readFileSync(INDEX_PATH, 'utf8');
const allIds = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const counts = new Map();
for (const id of allIds) {
  counts.set(id, (counts.get(id) || 0) + 1);
}
const duplicates = [...counts.entries()].filter(([, c]) => c > 1);
if (duplicates.length > 0) {
  fail('Duplicate HTML IDs found: ' + duplicates.map(([id, c]) => `#${id} (x${c})`).join(', '));
} else {
  pass(`Zero duplicate HTML IDs (${allIds.length} unique IDs in index.html)`);
}

// Check for stray inline .video-showcase blocks outside modals
const strayShowcases = [...html.matchAll(/class="[^"]*video-showcase[^"]*"/g)].length;
if (strayShowcases > 0) {
  fail(`Found ${strayShowcases} inline .video-showcase block(s); videos must live inside .video-modal`);
} else {
  pass('Zero stray inline .video-showcase blocks');
}

const videoCount = [...html.matchAll(/<video\b/g)].length;
const modalCount = [...html.matchAll(/class="(?:[^"]*\s)?video-modal(?:\s|")/g)].length;
if (videoCount !== modalCount) {
  fail(`<video> count (${videoCount}) does not match .video-modal count (${modalCount})`);
} else {
  pass(`<video> elements (${videoCount}) match .video-modal containers (${modalCount})`);
}

// 2. Static JS -> HTML ID cross-check + node --check syntax validation
const idSet = new Set(allIds);
const jsFiles = fs.readdirSync(JS_DIR).filter((f) => f.endsWith('.js')).sort();
const missingIds = [];

for (const file of jsFiles) {
  const fullPath = path.join(JS_DIR, file);
  try {
    execFileSync(process.execPath, ['--check', fullPath], { stdio: 'pipe' });
    pass(`Syntax OK: js/${file}`);
  } catch (err) {
    fail(`Syntax error in js/${file}: ${err.stderr ? err.stderr.toString() : err.message}`);
  }

  const code = fs.readFileSync(fullPath, 'utf8');
  for (const m of code.matchAll(/(?:getElementById|\$)\('([^']+)'\)/g)) {
    if (!idSet.has(m[1])) {
      missingIds.push(`js/${file} -> #${m[1]}`);
    }
  }
}

if (missingIds.length > 0) {
  fail('Static JS IDs missing from index.html: ' + missingIds.join(', '));
} else {
  pass('All static getElementById/$() references exist in index.html');
}

process.exit(failed ? 1 : 0);
