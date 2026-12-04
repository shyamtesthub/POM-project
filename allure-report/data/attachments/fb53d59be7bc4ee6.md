# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: customReport\screenshot1.spec.ts >> screenshots >> @5 specific element
- Location: tests\customReport\screenshot1.spec.ts:32:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.ESTs')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.ESTs') with timeout 5000ms
  - waiting for locator('.ESTs')

```

```yaml
- navigation:
  - link "About":
    - /url: https://about.google/?fg=1&utm_source=google-IN&utm_medium=referral&utm_campaign=hp-header
  - link "Store":
    - /url: https://store.google.com/IN?utm_source=hp_header&utm_medium=google_ooo&utm_campaign=GS100042&hl=en-IN
  - link "Gmail":
    - /url: https://mail.google.com/mail/&ogbl
  - link "Search for Images":
    - /url: https://www.google.com/imghp?hl=en&ogbl
    - text: Images
  - button "Google apps"
  - link "Sign in":
    - /url: https://accounts.google.com/ServiceLogin?hl=en&passive=true&continue=https://www.google.com/&ec=futura_exp_og_so_72776762_e
- img "Google"
- search:
  - button "Add files and tools"
  - combobox "Search"
  - button "Search by voice"
  - button "Search by image"
  - link "AI Mode"
  - button "Create images"
  - button "Ask about files"
  - button "Brainstorm"
  - button "I'm Feeling Lucky"
- text: "Google offered in:"
- link "हिन्दी":
  - /url: https://www.google.com/setprefs?sig=0_UbyR-xOyJEJkpbaJ_stfoj7558c%3D&hl=hi&source=homepage&sa=X&ved=2ahUKEwi2qN7ZpfGXAxWvUGwGHQ0aHeIQ2ZgBegQIABAp
- link "বাংলা":
  - /url: https://www.google.com/setprefs?sig=0_UbyR-xOyJEJkpbaJ_stfoj7558c%3D&hl=bn&source=homepage&sa=X&ved=2ahUKEwi2qN7ZpfGXAxWvUGwGHQ0aHeIQ2ZgBegQIABAq
- link "తెలుగు":
  - /url: https://www.google.com/setprefs?sig=0_UbyR-xOyJEJkpbaJ_stfoj7558c%3D&hl=te&source=homepage&sa=X&ved=2ahUKEwi2qN7ZpfGXAxWvUGwGHQ0aHeIQ2ZgBegQIABAr
- link "मराठी":
  - /url: https://www.google.com/setprefs?sig=0_UbyR-xOyJEJkpbaJ_stfoj7558c%3D&hl=mr&source=homepage&sa=X&ved=2ahUKEwi2qN7ZpfGXAxWvUGwGHQ0aHeIQ2ZgBegQIABAs
- link "தமிழ்":
  - /url: https://www.google.com/setprefs?sig=0_UbyR-xOyJEJkpbaJ_stfoj7558c%3D&hl=ta&source=homepage&sa=X&ved=2ahUKEwi2qN7ZpfGXAxWvUGwGHQ0aHeIQ2ZgBegQIABAt
- link "ગુજરાતી":
  - /url: https://www.google.com/setprefs?sig=0_UbyR-xOyJEJkpbaJ_stfoj7558c%3D&hl=gu&source=homepage&sa=X&ved=2ahUKEwi2qN7ZpfGXAxWvUGwGHQ0aHeIQ2ZgBegQIABAu
- link "ಕನ್ನಡ":
  - /url: https://www.google.com/setprefs?sig=0_UbyR-xOyJEJkpbaJ_stfoj7558c%3D&hl=kn&source=homepage&sa=X&ved=2ahUKEwi2qN7ZpfGXAxWvUGwGHQ0aHeIQ2ZgBegQIABAv
- link "മലയാളം":
  - /url: https://www.google.com/setprefs?sig=0_UbyR-xOyJEJkpbaJ_stfoj7558c%3D&hl=ml&source=homepage&sa=X&ved=2ahUKEwi2qN7ZpfGXAxWvUGwGHQ0aHeIQ2ZgBegQIABAw
- link "ਪੰਜਾਬੀ":
  - /url: https://www.google.com/setprefs?sig=0_UbyR-xOyJEJkpbaJ_stfoj7558c%3D&hl=pa&source=homepage&sa=X&ved=2ahUKEwi2qN7ZpfGXAxWvUGwGHQ0aHeIQ2ZgBegQIABAx
- contentinfo:
  - text: India
  - link "Advertising":
    - /url: https://www.google.com/intl/en_in/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
  - link "Business":
    - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
  - link "How Search works":
    - /url: https://google.com/search/howsearchworks/?fg=1
  - link "Privacy":
    - /url: https://policies.google.com/privacy?hl=en-IN&fg=1
  - link "Terms":
    - /url: https://policies.google.com/terms?hl=en-IN&fg=1
  - button "Settings"
```

# Test source

```ts
  1  | import {test,expect, chromium} from '@playwright/test'
  2  | 
  3  | 
  4  | 
  5  | test.describe("screenshots", ()=>{
  6  | 
  7  |     test("@1 normal view port", async ({page})=>{
  8  |         await page.goto("https://www.google.com/")
  9  |         await page.screenshot({path:"C:\\playwright\\tests\\recordings\\viewport.png"})
  10 |     })
  11 | 
  12 |     test("@2 full page", async ({page})=>{
  13 |         await page.goto("https://sdetqa.vercel.app/autoplay")
  14 |         await page.screenshot({path:"C:\\playwright\\tests\\recordings\\fullPage.png",fullPage:true})
  15 |     })
  16 | 
  17 |     test("@3 custom ss", async ({page})=>{
  18 |         await page.goto("https://sdetqa.vercel.app/autoplay")
  19 |         await page.screenshot({path:"C:\\playwright\\tests\\recordings\\custom.jpeg",fullPage:true,quality:100})
  20 |     })
  21 | 
  22 |     test("@4 specific area", async ({page})=>{
  23 |         await page.goto("https://sdetqa.vercel.app/autoplay")
  24 |         await page.screenshot({path:"C:\\playwright\\tests\\recordings\\custom.png",clip:{
  25 |             x:100,
  26 |             y:100,
  27 |             width:500,
  28 |             height:500
  29 |         }})
  30 |     })
  31 | 
  32 |     test("@5 specific element", async ({page})=>{
  33 |         await page.goto("https://www.google.com/")
  34 |         const logo = await page.locator(".ESTs")
> 35 |         await expect(logo).toBeVisible()
     |                            ^ Error: expect(locator).toBeVisible() failed
  36 |         await logo.screenshot({path:"C:\\playwright\\tests\\recordings\\spElement.png"})
  37 |         
  38 |     })
  39 | 
  40 |     test("@6 masking", async ({page})=>{
  41 |         await page.goto("https://sdetqa.vercel.app/autoplay")
  42 |         const fullName = await page.getByPlaceholder("John Doe")
  43 |         await fullName.fill("shyam")
  44 |         await page.screenshot({path:"C:\\playwright\\tests\\recordings\\mask.jpeg",fullPage:true,quality:100,mask:[fullName]})
  45 |     })
  46 | 
  47 |     test.skip("@7 timeStamp", async ({page})=>{
  48 |         await page.goto("https://sdetqa.vercel.app/autoplay")
  49 |         const fullName = await page.getByPlaceholder("John Doe")
  50 |         const stamp = new Date()
  51 |         const date = String(stamp.getFullYear())+String(stamp.getMonth())+String(stamp.getDay())
  52 |         const time = String(stamp.getHours())+String(stamp.getMinutes())+String(stamp.getSeconds())
  53 |         await fullName.fill("shyam")
  54 |         await page.screenshot({path:`C:\\playwright\\tests\\recordings\\${date}_${time}.png`})
  55 |     })
  56 | 
  57 |     test.skip("@8 video recording", async({})=>{
  58 |         const browser = await chromium.launch()
  59 |         const context = await browser.newContext({recordVideo:{
  60 |                 dir:"C:\\playwright\\tests\\recordings",
  61 |                 size:{width:1280,height:720}
  62 |             }
  63 |     
  64 |         })
  65 |         const page = await context.newPage()
  66 |         await page.goto("https://sdetqa.vercel.app/autoplay")
  67 |         const fullName = await page.getByPlaceholder("John Doe")
  68 |         await fullName.fill("shyam")
  69 |         await page.waitForTimeout(5000)
  70 |     })
  71 |     
  72 | })
```