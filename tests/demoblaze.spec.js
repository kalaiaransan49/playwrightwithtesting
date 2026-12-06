import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/demoLoginpage';
import { Homepage } from   '../pages/Homepage';
import { cartpage } from '../pages/cartpage';

//Login
test ('demoblaze', async ({page})=>{
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.Login('pavalon','test@123')
    await page.waitForTimeout(3000);

    //HomePage
    const home =new Homepage(page)
    await home.addProductToCart('Samsung galaxy s7');
   await page.waitForTimeout(3000)
   await home.gotocart();

   // cart page
    const cart = new cartpage(page)
    await page.waitForTimeout(3000)
    const status = await cart.checkProductInCart('Samsung galaxy s7');
    expect(await status).toBe(true);

});