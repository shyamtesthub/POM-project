# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orangeHRM.spec.ts >> OrangeHRM
- Location: tests\orangeHRM.spec.ts:4:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

Expected: "Orange"
Received: "OrangeHRM"
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | 
  4  | test ("OrangeHRM", async ({page})=>{
  5  | 
  6  |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  7  |     const pageTitle = await page.title()   // title check
> 8  |     expect(pageTitle).toEqual('Orange')
     |                       ^ Error: expect(received).toEqual(expected) // deep equality
  9  | 
  10 |     const logo = await page.getByAltText('company-branding') // logo check
  11 |     expect(logo).toBeVisible()
  12 | 
  13 |     const loginHeading = await page.getByRole("heading", {name:'Login'})
  14 |     expect(loginHeading).toBeVisible()
  15 | 
  16 |     const usernameGetByLabel = await page.getByLabel('Username')
  17 |     
  18 | 
  19 |     const insideUsername = await page.getByPlaceholder('Username')
  20 |     await insideUsername.fill('shyam_powalekar')
  21 | 
  22 |     const loginButtonGetByRole = page.getByRole('button', {name:' Login '})
  23 |     //expect(loginButtonGetByRole).toBeVisible()
  24 |     await loginButtonGetByRole.click()
  25 | 
  26 |     const forgotPw = page.getByText('Forgot your password? ')
  27 |     await expect(forgotPw).toBeVisible()
  28 | 
  29 | 
  30 |     await page.waitForTimeout(4000) 
  31 |     await page.close()
  32 | 
  33 |     
  34 | 
  35 | 
  36 | })
  37 | 
```