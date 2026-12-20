const { execFileSync } = require('node:child_process')
for (const script of [
  'title.browser.test.cjs',
  'fp.test.cjs',
  'career.test.cjs',
  'atelier.test.cjs',
  'weapon-portraits.browser.test.cjs',
  'collection.browser.test.cjs',
  'billets.browser.test.cjs',
  'sets.browser.test.cjs',
  'fit.browser.test.cjs',
  'workshop.browser.test.cjs',
  'input.browser.test.cjs',
  'gamepad.test.cjs',
  'menus.browser.test.cjs',
  'gamepad.browser.test.cjs',
  'portraits.browser.test.cjs',
  'integrated.browser.test.cjs',
]) execFileSync(process.execPath, [script], { stdio: 'inherit' })
