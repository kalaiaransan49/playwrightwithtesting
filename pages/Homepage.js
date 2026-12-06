exports.Homepage= class Homepage {
   constructor(page){
        this.page = page;
       this.productList = '//*[@id="tbodyid"]/div/div/div/h4/a';
        this.Addotocartbtn = '//a[normalize-space()="Add to cart"]'
        this.cart= '#cartur';
      }

       async addProductToCart(ProductName){
           const ProductList = await this.page.$$(this.productList);
           for ( const product of ProductList){
            if (ProductName === await product.textContent()){
            await product.click();
            break;
        }
    }

        await this.page.on('dialog' , async dialog =>{
          if(dialog.message().includes('added')){
            await dialog.accept();
          }
           })
           await this.page.locator(this.Addotocartbtn).click();
    }
    async gotocart(){

        await this.page.locator(this.cart).click();
    }

}
