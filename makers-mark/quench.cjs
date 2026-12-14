module.exports = async function quench(page) {
  const action = page.locator('#heat button.primary')
  await action.waitFor({timeout:65000})
  await page.evaluate(() => {
    const b = document.querySelector('#heat button.primary')
    b.click()
    return new Promise(resolve => setTimeout(() => { b.click(); resolve() }, 3760))
  })
  await action.click()
  await page.waitForSelector('#working',{state:'detached'})
}
