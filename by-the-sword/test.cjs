const { execFileSync } = require('node:child_process')
for (const script of [
  'title.browser.test.cjs',
  'fp.test.cjs',
  'career.test.cjs',
  'atelier.test.cjs',
  'weapon-portraits.browser.test.cjs',
  'workshop.browser.test.cjs',
  'input.browser.test.cjs',
  'gamepad.test.cjs',
  'menus.browser.test.cjs',
  'gamepad.browser.test.cjs',
  'portraits.browser.test.cjs',
  'contacts.browser.test.cjs',
  'patrol.browser.test.cjs',
  'wharf.browser.test.cjs',
  'integrated.browser.test.cjs',
]) execFileSync(process.execPath, [script], { stdio: 'inherit' })
