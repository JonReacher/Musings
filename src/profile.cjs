'use strict';
const fs = require('node:fs'),
  path = require('node:path');
function useExistingProfile(app) {
  // An explicit user-data-dir always wins. Preserve all Chromium partitions
  // and backup paths in place when upgrading an installed Orbit Arcade profile.
  const hasData = (dir) => fs.existsSync(path.join(dir, 'library.json'));
  const current = app.getPath('userData');
  if (!app.commandLine.hasSwitch('user-data-dir') && !hasData(current)) {
    const old = ['Orbit Arcade', 'orbit-arcade']
      .map((name) => path.join(app.getPath('appData'), name))
      .find(hasData);
    if (old) {
      app.setPath('userData', old);
      app.setPath('sessionData', old);
      return old;
    }
  }
  return current;
}
module.exports = { useExistingProfile };
