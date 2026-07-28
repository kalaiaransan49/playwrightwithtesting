import {test, expect} from '@playwright/test';

test('logintest', async ({page})=>{

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  await page.getByLabel('Username').fill('rahulshettyacademy');
  await page.getByLabel('Password').fill('Learning@830$3mK2');
  await page.getByRole('button', { name: 'Sign In' }).click();

});

/*test.only('logintest1', async ({page}) =>{

  await page.goto("https://www.google.com/");

  //await page.locator('#APjFqb').fill('playwright')

//await page.getByRole('combobox', { name: 'Search' }).fill('playwright');


//await page.getByLabel('Gmail').click();

//await page.getByRole('link', { name: 'Search for Images' }).click();

//await page.getByRole('button', { name: 'Google apps' }).click();
//await page.getByLabel('Google Account').click();

//await page.getByRole('button', {name:'Google Search'}).click();
//await page.getByRole('button', { name: "I'm Feeling Lucky" }).click();
await expect(page.getByRole('link', { name: 'About' })).toBeVisible();
await expect(page.getByRole('link', { name: 'Store' })).toBeVisible();
    await page.getByRole('link', { name: 'Store' }).click();

    await page.getByRole('link', { name: 'About' }).click();


await page.waitForTimeout(5000);*/



test.only('Handle About and Store links', async ({ page }) => {

    await page.goto('https://www.google.com');

    // Click About
    await page.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/about/);
        await page.waitForTimeout(5000);


    await page.goBack();


    // Click Store
    await page.getByRole('link', { name: 'Store' }).click();
    await expect(page).toHaveURL(/store/);
        await page.waitForTimeout(5000);


});




