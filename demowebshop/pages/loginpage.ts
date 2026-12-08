import { Page,Locator } from "@playwright/test";

export class Login{
    page:Page
    private readonly login : Locator
    private readonly email : Locator
    private readonly password : Locator
    remember : Locator
    logInBtn : Locator

    constructor(page:Page){
        this.page = page
        this.login = page.locator(".ico-login")
        this.email = page.locator("#Email")
        this.password = page.locator("#Password")
        this.remember = page.locator("#RememberMe")
        this.logInBtn = page.locator("//input[@value='Log in']")
    }

    async loginLink(){
        await this.login.click()
    }
    async fillEmail(email : string){
        await this.email.fill(email)
    }
    async fillPass(pass : string){
        await this.password.fill(pass)
    }
    async clickLogInBtn(){
        await this.logInBtn.click()
    }

    async completeLogin(email : string,pass:string){
        await this.loginLink()
        await this.fillEmail(email)
        await this.fillPass(pass)
        await this.clickLogInBtn()
    }

}