const fs = require('fs');
const path = require('path');

const APPS_DIR = path.join(__dirname, 'apps');
const OUTPUT = path.join(__dirname, 'manifest.json');

// Metadata files to look for at the app root level
const APP_LEVEL_FILES = [
  'learning-spec.json',
  'prd.md',
  'prompts-learner.md',
  'prompts-annotated.md',
  'instructor-guide.md',
  'spec.md',
  'spec-v2.md',
  'spec-v3.md',
  'prompt-log.md',
  'run-tests.js',
];

// Metadata files to look for in each version directory
const VERSION_LEVEL_FILES = [
  'build-log.md',
  'tests.md',
];

function toDisplayName(dirName) {
  return dirName
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function toKey(filename) {
  return filename.replace(/\.[^.]+$/, '');
}

function findEntryPoint(versionDir) {
  // Check for index.html at root, then public/index.html
  const direct = path.join(versionDir, 'index.html');
  if (fs.existsSync(direct)) return 'index.html';

  const pub = path.join(versionDir, 'public', 'index.html');
  if (fs.existsSync(pub)) return 'public/index.html';

  return null;
}

function generate() {
  const appDirs = fs.readdirSync(APPS_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory() && !d.name.startsWith('.'))
    .map(d => d.name)
    .sort();

  const apps = [];

  for (const appId of appDirs) {
    const appPath = path.join(APPS_DIR, appId);

    // Find versions (directories matching v1, v2, ...)
    const versionDirs = fs.readdirSync(appPath, { withFileTypes: true })
      .filter(d => d.isDirectory() && /^v\d+$/.test(d.name))
      .map(d => d.name)
      .sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));

    if (versionDirs.length === 0) continue;

    // Build version entries
    const versions = [];
    for (const vId of versionDirs) {
      const vPath = path.join(appPath, vId);
      const entry = findEntryPoint(vPath);
      if (!entry) continue;

      const files = {};
      for (const fname of VERSION_LEVEL_FILES) {
        if (fs.existsSync(path.join(vPath, fname))) {
          files[toKey(fname)] = `apps/${appId}/${vId}/${fname}`;
        }
      }

      versions.push({
        id: vId,
        entryPoint: `apps/${appId}/${vId}/${entry}`,
        files,
      });
    }

    // Collect app-level metadata
    const metadata = {};
    for (const fname of APP_LEVEL_FILES) {
      if (fs.existsSync(path.join(appPath, fname))) {
        metadata[toKey(fname)] = `apps/${appId}/${fname}`;
      }
    }

    apps.push({
      id: appId,
      name: toDisplayName(appId),
      versions,
      metadata,
    });
  }

  const manifest = {
    generated: new Date().toISOString(),
    apps,
  };

  fs.writeFileSync(OUTPUT, JSON.stringify(manifest, null, 2));
  console.log(`Manifest generated: ${apps.length} apps, ${apps.reduce((s, a) => s + a.versions.length, 0)} total versions`);
  console.log(`Written to: ${OUTPUT}`);
}

generate();
