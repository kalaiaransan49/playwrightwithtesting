import {test, expect} from '@playwright/test'

test('Automation Practise Exercise', async({page})=>{
      await page.goto('http://automationexercise.com');
      //await page.waitForTimeout(1000);
      await expect(page).toHaveTitle('Automation Exercise');
      await page.getByRole('link', { name: 'login' }).click();
      //await expect(page).toContainText('New User Signup!');
      await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
      await page.getByText('New User Signup!').click();
      //await page.waitForTimeout(1000);
      await page.getByPlaceholder('Name').fill('kalaiarasan');
      //await page.locator('//input[@type="email"]').fill('kalaiarasan1409@gmail.com');
      await page.locator('[data-qa="signup-email"]').fill('kalaiarasan1409@gmail.com');
      await page.getByRole('button', {name: 'Signup'}).click();
      //await page.waitForTimeout(1000);
     await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();
      //await page.waitForTimeout(1000);
      await page.getByRole('radio', {name: 'Mr.'}).check();
      await page.locator('[data-qa="password"]').fill('kalaiarasan@123');
      //await page.waitForTimeout(1000);
      await page.locator('[data-qa="days"]').selectOption('14');
      await page.locator('[data-qa="months"]').selectOption('September');
      await page.locator('[data-qa="years"]').selectOption('1998');
      await page.getByRole('checkbox',{name: 'Sign up for our newsletter!'}).check();
      await page.getByRole('checkbox', {name: 'Receive special offers from our partners!'}).check();
      //await page.waitForTimeout(1000);
      await page.locator('[data-qa="first_name"]').fill('kalaiarasan');
      await page.locator('[data-qa="last_name"]').fill('k');
      await page.locator('[data-qa="address"]').fill('chennai');
      await page.locator('[data-qa="country"]').selectOption('India');
      await page.locator('[data-qa="state"]').fill('Tamilnadu');
      await page.locator('[data-qa="city"]').fill('chennai');
      await page.locator('[data-qa="zipcode"]').fill('600001');
      await page.locator('[data-qa="mobile_number"]').fill('1234567890');
      await page.getByRole('button',{name: 'Create Account'}).click();
      //await page.waitForTimeout(5000);
      await expect(page.getByRole('heading',{name:'Account Created!'})).toBeVisible();
      // Account Created! page
//await expect(page.getByRole('heading', { name: 'Account Created!' })).toBeVisible();
      await page.getByRole('link', { name: 'Continue' }).click();
// or: await page.locator('[data-qa="continue-button"]').click();

      await expect(page.getByText('Logged in as kalaiarasan')).toBeVisible();
      await page.getByRole('link', { name: 'Delete Account' }).click();

// Account Deleted! page
      await expect(page.getByRole('heading', { name: 'Account Deleted!' })).toBeVisible();
      await page.getByRole('link', { name: 'Continue' }).click();


})

