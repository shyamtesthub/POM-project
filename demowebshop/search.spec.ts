import {test,expect} from './fixtures'
import { HomePage } from './pages/home'


test.describe("search and checkout", async ()=>{

    test("CHECKOUT FLOW", async ({page,home,login})=>{

        await test.step("go to site", async()=>{
            await page.goto("https://demowebshop.tricentis.com/")
        })

        await test.step("go to login link", async()=>{
            await login.completeLogin("shyampowalekar132@gmail.com","shyam@123")
            await page.waitForTimeout(5000)
        })

        await test.step("search product",async ()=>{
            await home.searchbar("$100 Physical Gift Card")
            await home.selectProductByName("$100 Physical Gift Card")
            await page.waitForTimeout(3000)
        })
    })
})