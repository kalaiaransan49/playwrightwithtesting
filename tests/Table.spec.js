import{ test, expect } from '@playwright/test';

test('table', async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

    const table=await page.locator('#productTable')

    //total number of columns in the table

    const columns = await table.locator('thead tr th')
    console.log("toatal number of columns in the table: "+ await columns.count())
    expect(await columns.count()).toBe(4)

    await table.locator('tbody tr')
    console.log("total number of rows in the table: "+ await rows.count())
    expect(await rows.count()).toBe(5)

    await page.waitForTimeout(5000)

});