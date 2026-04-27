const { test } = require('../lambdatest-setup')
const { expect } = require('@playwright/test')

test.describe('Browse LambdaTest in different search engines', () => {
  test('Search LambdaTest on DuckDuckGo', async ({ page }) => {
    await page.goto('https://duckduckgo.com')

    const element = page.locator('[name="q"]')
    await element.click()
    await element.type('LambdaTest')
    await element.press('Enter')

    const title = await page.title()
    console.log('Page title:: ', title)

    expect(title).toEqual(expect.stringContaining('LambdaTest'))
  })
})