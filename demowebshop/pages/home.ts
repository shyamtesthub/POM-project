import { Page,Locator } from "@playwright/test";


export class HomePage{
    page :Page
    customerInfo : Locator
    logOut : Locator
    shoppingCart : Locator
    wishlist : Locator
    searchBar : Locator
    searchBtn : Locator
    searchOptions : Locator

    constructor(page:Page){
        this.page = page
        this.customerInfo = page.locator(".account").first()
        this.logOut = page.locator(".ico-logout")
        this.shoppingCart = page.locator(".cart-label",{hasText:'Shopping cart'})
        this.wishlist = page.locator(".cart-label",{hasText:'Wishlist'})
        this.searchBar = page.locator("#small-searchterms").first()
        this.searchBtn = page.locator(".button-1").nth(1)
        //this.searchOptions = page.locator("#ui-id-1 li a")
        this.searchOptions = page.locator("ul.ui-autocomplete li.ui-menu-item")
    }

    async myAccount(){
        await this.customerInfo.click()
    }

    async logout(){
        await this.logOut.click()
    }

    async cart(){
        await this.shoppingCart.click()
    }

    async wishList(){
        await this.wishlist.click()
    }

    async searchbar(productName : string){
        await this.searchBar.fill(productName)
        console.log("search text entered:", await this.searchBar.inputValue())
    }


    async selectProductByName(productName : String){
        const count = await this.searchOptions.count()
        console.log("number of suggestions:", count)

        for(let i=0;i<=count;i++){
            const options = this.searchOptions.nth(i)
            const text = ((await options.innerText()).trim())

            console.log("products found", text)

            if(text.toLowerCase().includes(productName.toLowerCase())){
                await options.click()
                console.log("product selected", text)
                return
            }
        }
    }

    async Search(){
        await this.searchBtn.click()
    }
}