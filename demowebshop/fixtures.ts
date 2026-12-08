import { test as base } from '@playwright/test';


import { StartPage } from './pages/startPage';
import { Register } from './pages/registerPage';
import { HomePage } from './pages/home';
import { Login } from './pages/loginpage';

type pageFixtures={
    startpage : StartPage
    registerpage : Register
    home : HomePage
    login : Login
}

export const test = base.extend<pageFixtures>({
    startpage:async({page},use)=>{
        await page.goto("https://demowebshop.tricentis.com/")
        await use(new StartPage(page))
    },

    registerpage:async({page},use)=>{
        await use(new Register(page))
    },

    home:async({page},use)=>{
        await use(new HomePage(page))
    },
    login:async({page},use)=>{
        await use(new Login(page))
    }
})


export {expect} from "@playwright/test"