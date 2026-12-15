# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboardPageTest.spec.ts >> Verify Theme Change
- Location: tests\dashboardPageTest.spec.ts:20:1

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator:  getByTitle('Switch to light mode')
Expected: "Switch to light Mode"
Received: "Switch to light mode"
Timeout:  5000ms

Call log:
  - Expect "toHaveAttribute" getByTitle('Switch to light mode') with timeout 5000ms
  - waiting for getByTitle('Switch to light mode')
    2 × locator resolved to <button type="button" title="Switch to light mode" aria-label="Switch to light mode" class="nav-module__Efbrta__themeToggle nav-module__Efbrta__themeToggleSwitching">…</button>
      - unexpected value "Switch to light mode"
    10 × locator resolved to <button type="button" title="Switch to light mode" aria-label="Switch to light mode" class="nav-module__Efbrta__themeToggle">…</button>
       - unexpected value "Switch to light mode"

```

```yaml
- button "Switch to light mode"
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import { loginPage } from "../pages/loginPage";
  3  | import { dashboardPage } from "../pages/dashboardPage";
  4  | import data from "../testData/dashboardPage.json"
  5  | 
  6  | let lp : loginPage
  7  | let dp : dashboardPage
  8  | test.beforeEach(async({page})=> {
  9  |     lp = new loginPage(page)
  10 |     dp = new dashboardPage(page)
  11 |     await lp.navigateToUrl(data.url)
  12 |     await lp.loginToApp(data.username,data.password)
  13 | })
  14 | test('Verify Dashboard page',async({page})=>{
  15 |     await expect(dp.welcomeMsg).toHaveText(data.welecomeMessage)
  16 | })
  17 | test("Verify Total Balance Display",async({page})=>{
  18 | await expect(dp.netWorth).toHaveText(data.totalBalance)
  19 | })
  20 | test("Verify Theme Change",async({page})=>{
  21 |     await dp.clickOnThemeChange()
> 22 |     await expect(dp.darkThemeOnPage).toHaveAttribute('title',data.darkThemeOnPage)
     |                                      ^ Error: expect(locator).toHaveAttribute(expected) failed
  23 | })
```