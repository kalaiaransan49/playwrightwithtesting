exports.LoginPage = 
class LoginPage{

    constructor(page){
      this.page = page;
      this.username= '//input[@name="username"]';
      this.password='//input[@name="password"]';
      this.sign= '//button[@type="submit"]';
     }

     async gotologin(){

        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
     }

      async signin (username,password){
        await this.page.locator(this.username).fill(username)
        await this.page.locator(this.password).fill(password)
        await this.page.locator(this.sign).click();


      }
}

