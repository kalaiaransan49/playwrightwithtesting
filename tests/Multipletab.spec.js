import { test, expect, chromium, page } from '@playwright/test';

test("Handle multiple tabs", async ({ page: Page }) => 
    
    {
const browser= await chromium.launch({headless :false});

 const context= await browser.newContext();

 const page=await context.newPage();

 await page.goto('https://demo-qa-app.azurewebsites.net/');
 await page.locator("text=Alerts, Frame & Windows").click();
 await page.locator("text=Browser Windows").click();

 const[newTab]=await Promise.all([
  page.waitForEvent("popup"),
  await page.locator("#tabButton").click()
])

await newTab.waitForLoadState();
console.log("New tab url is: ", newTab.url());
await page.waitForTimeout(5000);
await newTab.close();

})

test.only("Handle multiple windows", async ({ page: Page }) => 
    
    {
const browser= await chromium.launch({headless :false});

 const context= await browser.newContext();

 const page=await context.newPage();

 await page.goto('https://demo-qa-app.azurewebsites.net/');
 await page.locator("text=Alerts, Frame & Windows").click();
 await page.locator("text=Browser Windows").click();

 const[newWindow]=await Promise.all([
  context.waitForEvent("page"),
  await page.locator("#windowButton").click()
])

await newWindow.waitForLoadState();
console.log("New window url is: ", newWindow.url());
await page.waitForTimeout(5000);
await newWindow.close();


    });