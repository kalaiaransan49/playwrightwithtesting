import {test , expect} from '@playwright/test';

test('client app' , async ({page})=>{

  const title = await page.goto("https://rahulshettyacademy.com/client/");
  console.log(await page.title());
  await page.locator('.text-reset').click();
  await page.locator("#firstName").fill("Jayapandiyan");
  await page.locator("#lastName").fill('kalai');
  await page.locator("#userEmail").fill("jayapandiyan4034@gmail.com");
  await page.locator("#userMobile").fill('1234567890');
  //await page.locator('.custom-select*').selectOption();
  const dropdown = page.locator('select.custom-select.ng-untouched.ng-pristine.ng-valid');
 await dropdown.selectOption('Engineer');
  await page.locator("//input[@type='radio' and @value='Male']").click();
  await page.locator("#userPassword").fill("Kalaidhoni@123");
  await page.locator("#confirmPassword").fill("Kalaidhoni@123");

  await page.locator("//input[@type='checkbox']").check();
  await page.waitForTimeout(5000);

  await page.locator('#login').click();


  

});