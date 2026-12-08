import {test,expect} from './fixtures'
import { Register } from './pages/registerPage'
import { StartPage } from './pages/startPage'


test.describe("register", ()=>{
    
    test("register flow", async ({page,startpage,registerpage})=>{

        await test.step("go to site",async()=>{
            await page.goto("https://demowebshop.tricentis.com/")
        })

        await test.step("go to register",async()=>{
            startpage.clickRegister()
        })

        await test.step("fill details",async()=>{
            await registerpage.selectMale()
            await registerpage.fillFirstname("shyam")
            await registerpage.fillLastname("powalekar")
            await registerpage.Fillemail("shyampowalekar132@gmail.com")
            await registerpage.Fillpassword("shyam@123")
            await registerpage.Copassword("shyam@123")
            await registerpage.clickReg()
            await page.waitForTimeout(3000)
            await registerpage.clickContinue()

            await page.waitForTimeout(3000)
        })

        
    })
})


