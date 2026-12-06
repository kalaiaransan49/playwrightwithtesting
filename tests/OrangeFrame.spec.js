import{test, expect} from '@playwright/test'
import { LoginPage }  from '../pages/orangeLogin'


test('orange', async({page})=>{
    const login = new LoginPage(page);
    await login.gotologin();
    await login.signin('Admin','admin123');
    //await login.signin.click();
    await page.waitForTimeout(3000)

})