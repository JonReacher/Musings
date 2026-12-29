// Cross-build an unsigned, portable Windows x64 ZIP. No Wine, system Electron
// or native installer is required. Run from a clean checkout with npm ci.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';
import { createPackageFromFiles, extractFile } from '@electron/asar';
import {
  flipFuses,
  FuseState,
  FuseV1Options as Fuse,
  FuseVersion,
  getCurrentFuseWire,
} from '@electron/fuses';
import { downloadArtifact } from '@electron/get';
import AdmZip from 'adm-zip';
import { Data, NtExecutable, NtExecutableResource, Resource } from 'resedit';

const root = resolve(import.meta.dirname, '..');
const stage = join(root, 'build', 'package');
const dist = join(root, 'dist');
mkdirSync(stage, { recursive: true });
mkdirSync(dist, { recursive: true });
const readJSON = (file) => JSON.parse(readFileSync(join(root, file), 'utf8'));
const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex');
const manifest = readJSON('package.json');
const product = manifest.productName;
const exeName = product + '.exe';
const exeFile = join(stage, exeName);
const appFile = join(stage, 'app.asar');
const output = join(dist, product + '-' + manifest.version + '-Windows-x64.zip');

async function getRuntime() {
  const version = manifest.devDependencies.electron;
  assert.equal(
    readJSON('node_modules/electron/package.json').version,
    version,
    'Run npm ci to install the pinned Electron version.'
  );
  const filename = `electron-v${version}-win32-x64.zip`;
  const checksums = readJSON('node_modules/electron/checksums.json');
  assert.ok(checksums[filename], 'Missing pinned Windows checksum.');
  const local = join(root, 'build', filename);
  const path = existsSync(local)
    ? local
    : await downloadArtifact({
        version,
        artifactName: 'electron',
        platform: 'win32',
        arch: 'x64',
        checksums,
        cacheRoot: join(root, 'build', 'electron-cache'),
      });
  const archive = readFileSync(path);
  assert.equal(sha256(archive), checksums[filename], 'Electron checksum mismatch.');
  return new AdmZip(archive);
}

// Expand only the application's allowlist, never the entire project folder.
function expand(name) {
  const stat = lstatSync(join(root, name));
  if (stat.isDirectory()) {
    return readdirSync(join(root, name))
      .filter((file) => !file.startsWith('.'))
      .flatMap((file) => expand(name + '/' + file));
  }
  assert.ok(stat.isFile(), 'Expected a regular file at ' + name);
  return [name];
}

async function packApp() {
  const inputs = ['package.json', 'src', 'ui', 'assets', 'game/index.html', 'game/game.js', 'game/style.css']
    .flatMap(expand)
    .concat(
      ['parse5', 'entities'].flatMap((name) => {
        const folder = 'node_modules/' + name;
        return [
          folder + '/LICENSE',
          folder + '/package.json',
          ...expand(folder + '/dist').filter((path) => path.endsWith('.js')),
        ];
      })
    )
    .sort();
  for (const required of [manifest.main, 'src/preload.cjs', 'ui/index.html', 'assets/midnight.png']) {
    assert.ok(inputs.includes(required), 'Missing application file ' + required);
  }
  await createPackageFromFiles(
    root,
    appFile,
    inputs.map((file) => join(root, file))
  );
  for (const file of inputs) {
    const actual = extractFile(appFile, file);
    assert.ok(actual.equals(readFileSync(join(root, file))), 'ASAR mismatch for ' + file);
  }
  console.log('Verified', inputs.length, 'application files in app.asar');
}

const flags = {
  [Fuse.RunAsNode]: false,
  [Fuse.EnableNodeOptionsEnvironmentVariable]: false,
  [Fuse.EnableNodeCliInspectArguments]: false,
  [Fuse.OnlyLoadAppFromAsar]: true,
};
const language = { lang: 1033, codepage: 1200 };
const icons = Data.IconFile.from(readFileSync(join(root, 'assets/midnight.ico'))).icons.map(
  (item) => item.data
);
assert.ok(icons.length, 'The Windows icon is empty.');

function brandExecutable() {
  // Resource changes invalidate the vendor signature. The result is unsigned.
  const pe = NtExecutable.from(readFileSync(exeFile), { ignoreCert: true });
  const res = NtExecutableResource.from(pe);
  const [group] = Resource.IconGroupEntry.fromEntries(res.entries);
  Resource.IconGroupEntry.replaceIconsForResource(res.entries, group.id, group.lang, icons);
  const [info] = Resource.VersionInfo.fromEntries(res.entries);
  info.setFileVersion(manifest.version, language.lang);
  info.setProductVersion(manifest.version, language.lang);
  info.setStringValues(language, {
    FileDescription: product,
    ProductName: product,
    CompanyName: product,
    FileVersion: manifest.version,
    ProductVersion: manifest.version,
    InternalName: exeName,
    OriginalFilename: exeName,
  });
  info.outputToResourceEntries(res.entries);
  res.outputResource(pe);
  writeFileSync(exeFile, Buffer.from(pe.generate()));
}

async function verifyExecutable() {
  const wire = await getCurrentFuseWire(exeFile);
  for (const [i, enabled] of Object.entries(flags)) {
    assert.equal(wire[i], enabled ? FuseState.ENABLE : FuseState.DISABLE, Fuse[i]);
  }
  const pe = NtExecutable.from(readFileSync(exeFile));
  const { fileHeader, optionalHeader } = pe.newHeader;
  assert.equal(fileHeader.machine, 0x8664, 'Not AMD64');
  assert.equal(optionalHeader.magic, 0x20b, 'Not PE32+');
  assert.equal(optionalHeader.subsystem, 2, 'Not a Windows GUI application');
  const sections = pe.getAllSections().map((s) => s.info);
  let end = 0;
  for (const section of sections) {
    assert.ok(section.virtualAddress >= end, 'Overlapping PE sections');
    end = section.virtualAddress + section.virtualSize;
  }
  assert.ok(optionalHeader.sizeOfImage >= end, 'Truncated PE image');
  const { entries } = NtExecutableResource.from(pe);
  const [info] = Resource.VersionInfo.fromEntries(entries);
  const [group] = Resource.IconGroupEntry.fromEntries(entries);
  assert.equal(info.getStringValues(language).ProductName, product);
  assert.equal(info.getStringValues(language).ProductVersion, manifest.version);
  // Windows stores dimensions in the group directory. A zero byte denotes 256.
  // Match each directory entry to its RT_ICON bytes, including the alpha mask.
  assert.equal(group.icons.length, icons.length);
  for (const item of group.icons) {
    const image = icons.find((i) => i.width === (item.width || 256) && i.height === (item.height || 256));
    assert.ok(image, 'Missing Midnight icon size');
    const resource = entries.find((e) => e.type === 3 && e.id === item.iconID && e.lang === group.lang);
    assert.ok(resource, 'Missing RT_ICON resource');
    assert.equal(resource.bin.byteLength, item.dataSize);
    assert.equal(
      sha256(Buffer.from(resource.bin)),
      sha256(Buffer.from(image.bin || image.generate())),
      'Embedded icon differs from Midnight artwork at ' + image.width + 'px'
    );
  }
  console.log('Verified Windows x64 PE, product metadata, icons and Electron fuses');
}

function distribute(runtime) {
  const zip = new AdmZip({ noSort: true });
  const expected = new Map();
  function add(name, data) {
    const path = product + '/' + name;
    assert.ok(!expected.has(path), 'Duplicate package entry ' + path);
    expected.set(path, sha256(data));
    const { header } = zip.addFile(path, data, '', name === exeName ? 0o755 : 0o644);
    // Fixed DOS timestamp and creator metadata keep successive builds stable.
    header.timeval = 0x00210000; // January 1, 1980
    header.made = 0x0314;
  }
  add(exeName, readFileSync(exeFile));
  add('resources/app.asar', readFileSync(appFile));
  add('EASYLIST-NOTICE.txt', readFileSync(join(root, 'src', 'filter-data', 'NOTICE.txt')));
  for (const name of ['README.md', 'saves.md', 'filters.md']) {
    if (existsSync(join(root, name))) add(name, readFileSync(join(root, name)));
  }
  for (const file of runtime.getEntries()) {
    if (file.isDirectory || ['electron.exe', 'resources/default_app.asar'].includes(file.entryName)) continue;
    add(file.entryName, file.getData());
  }
  for (const name of [
    'LICENSE',
    'LICENSES.chromium.html',
    'resources.pak',
    'icudtl.dat',
    'locales/en-US.pak',
  ]) {
    assert.ok(expected.has(product + '/' + name), 'Missing runtime file ' + name);
  }

  const temp = join(stage, 'portable.zip');
  zip.writeZip(temp);
  const bytes = readFileSync(temp);
  const entries = new AdmZip(bytes).getEntries();
  assert.equal(entries.length, expected.size);
  for (const file of entries) {
    assert.equal(sha256(file.getData()), expected.get(file.entryName), 'ZIP mismatch for ' + file.entryName);
  }
  renameSync(temp, output);
  console.log('Verified', entries.length, 'ZIP entries in', output);
  console.log('SHA-256', sha256(bytes));
}

const runtime = await getRuntime();
await packApp();
writeFileSync(exeFile, runtime.readFile('electron.exe'));
await flipFuses(exeFile, { version: FuseVersion.V1, ...flags });
brandExecutable();
await verifyExecutable();
distribute(runtime);
