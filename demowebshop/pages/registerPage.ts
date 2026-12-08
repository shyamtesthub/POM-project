import {Page,Locator} from '@playwright/test'

export class Register{
    private readonly page:Page
    private readonly male : Locator
    private readonly female : Locator
    private readonly firstName : Locator
    private readonly lastName : Locator
    private readonly email : Locator
    private readonly password : Locator
    private readonly Cpassword : Locator
    private readonly regBtn : Locator
    private readonly continue : Locator
    
    
    constructor(page:Page){
        this.page = page
        this.male = page.locator("#gender-male")
        this.female = page.locator("#gender-female")
        this.firstName = page.locator("#FirstName")
        this.lastName = page.locator("#LastName")
        this.email = page.locator("#Email")
        this.password = page.locator("#Password")
        this.Cpassword = page.locator("#ConfirmPassword")
        this.regBtn = page.locator("#register-button")
        this.continue = page.locator(".buttons").nth(1)
        
    }

    async selectMale(){
        await this.male.click()
    }

    async clickFemale(){
        await this.female.click()
    }

    async fillFirstname(firstname : string){
        await this.firstName.fill(firstname)
    }

    async fillLastname(lastname : string){
        await this.lastName.fill(lastname)
    }

    async Fillemail(email : string){
        await this.email.fill(email)
    }

    async Fillpassword(pass : string){
        await this.password.fill(pass)
    }

    async Copassword(cpass : string){
        await this.Cpassword.fill(cpass)
    }

    async clickReg(){
        await this.regBtn.click()
    }

    async clickContinue(){
        await this.continue.click()
    }

    async fullRegister(firstname : string,lastname : string,email : string,pass : string,cpass : string){
        this.selectMale()
        this.fillFirstname(firstname)
        this.fillLastname(lastname)
        this.Fillemail(email)
        this.Fillpassword(pass)
        this.Copassword(cpass)
        this.clickReg()
    }

}

