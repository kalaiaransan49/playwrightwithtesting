import {test, expect} from '@playwright/test'

test.skip('dynamic dp', async({page})=>{


     await page.goto('https://testautomationpractice.blogspot.com/');
     const box = await page.getByPlaceholder('Select an item');
     const items = await page.locator('//div[@id="dropdown"]/div');
     await box.click();
     const total = await items.count();

     for (let i=0;i<total;i++){
          await box.click();
          const item = await items.nth(i);
         const text = (await item.textContent()).trim();

         await item.click();
         await expect(box).toHaveValue(text);

}

})

test('link', async({page})=>{
     await page.goto('https://testautomationpractice.blogspot.com/')
     await page.getByRole('link' , {name:'Udemy Courses'}).click();
     await expect(page).toHaveURL(/pavanonlinetrainings\.com/);

     await page.goBack();
     await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    


})