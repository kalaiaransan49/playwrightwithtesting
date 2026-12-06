import{test, expect} from '@playwright/test'
import { count } from 'node:console';

test.skip('handling dynamic checkbox', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    const checkbox = await page.locator('//input[@type="checkbox"]');
    const count = await checkbox.count();

    for(let i=0; i<count; i++){
      await checkbox.nth(i).check();


    }
})
     
test.skip('specific checkbox' , async({page})=>{

     await page.goto('https://testautomationpractice.blogspot.com/');
     const checks= page.locator('//input[@type="checkbox"]');
     const count= await checks.count();

     for(let i=0; i<count; i++){
        if(i ===1 || i===3){
          await checks.nth(i).check();
          await page.waitForTimeout(3000);
        }


     }



})

test('radio', async({page})=>{
     await page.goto('https://testautomationpractice.blogspot.com/');
     const radio = page.locator('//input[@type="radio"]');
     const count = await radio.count();

     for(let i=0; i<count; i++){
        
         await radio.nth(i).check();
         await radio.nth(i).screenshot({path:'screenshot3.png'});
        await page.waitForTimeout(3000);
     }

})

test.skip('table', async({page})=>{
   await page.goto('https://testautomationpractice.blogspot.com/');
   const rows = page.locator('table//tbody//tr');
   const rowCount = await rows.count();
   console.log('table rows: ${rowCount}');
  for (let i=0; i<rowCount;i++){
     const bookName = await rows.nth(i).locator('td').nth(0).textContent();
     const author = await rows.nth(i).locator('td').nth(1).textContent();
     const subject = await rows.nth(i).locator('td').nth(2).textContent();
     const price = await rows.nth(i).locator('td').nth(3).textContent();

  console.log('${bookName} | ${author} | ${subject} | ${price}')


  }

})
