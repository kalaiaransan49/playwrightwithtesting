import {test, expect} from '@playwright/test';


test ('ui test', async ({page})=> {
    
await page.goto ("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await page.locator('#username').fill('rahulshettyacademy');
await page.locator('#password').fill('Learning@830$3mK2');
await page.locator('#signInBtn').click();

await page.locator('text=Nokia Edge').click();

await page.fill('input[name="name"]', 'kalaiarasan');
await page.fill('input[name="email"]', 'kalaiarasan1409@gmail.com');
await page.fill('#exampleInputPassword1', 'Kalaiarasan');

await page.getByRole('checkbox', { name: 'Check me out if you Love IceCreams!' }).check();

await page.locator('#exampleFormControlSelect1').selectOption('Female');

await page.locator('#inlineRadio2').check();

await page.getByRole('button',{name:'Submit'}).click();

console.log(await page.locator('.alert.alert-success.alert-dismissible').textContent());
await expect(page.locator('.alert.alert-success.alert-dismissible')).toContainText('Success');
await page.locator('input[name="bday"]').fill('1994-09-14');
await page.waitForTimeout(5000);
//console.log(await page.locator("[style*='block']").textContent());
//await expect(page.locator("[style*='block']")).toContainText('Incorrect');
});