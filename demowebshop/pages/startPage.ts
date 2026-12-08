import {Page,Locator} from '@playwright/test'

export class StartPage{
    private readonly page:Page
    private readonly register : Locator
    private readonly logIn : Locator
    private readonly ShoopingCart : Locator
    private readonly wishlist : Locator
    
    constructor(page:Page){
        this.page = page
        this.register = page.locator(".ico-register")
        this.logIn = page.locator(".ico-login")
        this.ShoopingCart = page.locator("a .cart-label",{hasText :'Shopping cart'})
        this.wishlist = page.locator("a .cart-label",{hasText :'Wishlist'})
    }

    async clickRegister(){
        await this.register.click()
    }

    async clickLogin(){
        await this.logIn.click()
    }

    async ClickshoopingCart(){
        await this.ShoopingCart.click()
    }

    async clickWishlist(){
        await this.wishlist.click()
    }
}