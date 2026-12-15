import { test, expect } from "@playwright/test";
import { loginPage } from "../pages/loginPage";
import { dashboardPage } from "../pages/dashboardPage";
import data from "../testData/dashboardPage.json"

let lp : loginPage
let dp : dashboardPage
test.beforeEach(async({page})=> {
    lp = new loginPage(page)
    dp = new dashboardPage(page)
    await lp.navigateToUrl(data.url)
    await lp.loginToApp(data.username,data.password)
})
test('Verify Dashboard page',async({page})=>{
    await expect(dp.welcomeMsg).toHaveText(data.welecomeMessage)
})
test("Verify Total Balance Display",async({page})=>{
await expect(dp.netWorth).toHaveText(data.totalBalance)
})
test("Verify Theme Change",async({page})=>{
    await dp.clickOnThemeChangeToDark()
    await expect(dp.darkThemeOnPage).toHaveAttribute('title',data.darkThemeOnPage)
    await dp.clickOnThemeChangeToLight()
    await expect(dp.lightThemeOnPage).toHaveAttribute('title',data.lightThemeOnPage)
})
test("Verify Logout",async({page})=>{
    await dp.clickOnLogout()
    await expect(lp.submit).toBeVisible()
})