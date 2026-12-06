exports.LoginPage =
class LoginPage{

   constructor(page){
       this.page = page;
       this.loginlink = "#login2";
       this.userInput = "#loginusername";
       this.passInput = "#loginpassword";
       this.signinbutton = "//button[normalize-space()='Log in']";
 }

    async gotoLoginPage() {
       await this.page.goto('https://demoblaze.com/');

    }

   async Login(username,password){
        await this.page.locator(this.loginlink).click();
        await this.page.locator(this.userInput).fill(username);
        await this.page.locator(this.passInput).fill(password);
        await this.page.locator(this.signinbutton).click();



   }

}