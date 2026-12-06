import {test, expect} from '@playwright/test'

test('admin', async({page})=>{
    
     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
     //const logo = await page.getByAltText('orangehrm-logo').textContent();
     //console.log(logo);
     await page.getByPlaceholder('username').fill('Admin');
     await page.getByPlaceholder('password').fill('admin123');
     await page.getByRole('button',{name: 'login'}).click();
     await page.waitForTimeout(2000);
    
      await page.getByText('Admin',{exact:true}).click();
      await page.waitForTimeout(3000)

    //await page.getByRole('TextBox').first().fill('testuser');
    //await page.locator('oxd-input oxd-input--active').first();
    await page.getByRole('textbox').nth(1).fill('FMLName');
    await page.locator('.oxd-select-text-input').first().click();
    await page.getByRole('option', { name: 'ESS' }).click();
    await page.getByPlaceholder('Type for hints...').fill('Qwerty Qwerty LName');
    await page.getByRole('option', { name: /Qwerty/ }).click();
    await page.locator('.oxd-select-text-input').nth(1).click()
    await page.getByRole('option',{name:'Enabled'}).click()
    await page.getByRole('button',{name:'Search'}).click();
    await page.waitForTimeout(3000)
})