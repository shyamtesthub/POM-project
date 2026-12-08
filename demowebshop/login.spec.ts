import {test,expect} from './fixtures'

test.describe("login", ()=>{
    
    test("Login Flow", async ({login,page})=>{

        await test.step("go to site", async()=>{
            await page.goto("https://demowebshop.tricentis.com/")
        })

        await test.step("go to login link", async()=>{
            await login.completeLogin("shyampowalekar132@gmail.com","shyam@123")
            await page.waitForTimeout(5000)
        })

        

    })
})