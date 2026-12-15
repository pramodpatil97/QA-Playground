import { Locator,Page } from "@playwright/test";
//https://qaplayground.com/bank/login
export class dashboardPage{
    page:Page
    welcomeMsg:Locator 
    themeChangeToDark:Locator
    themeChangeToLight:Locator
    darkThemeOnPage:Locator
    lightThemeOnPage:Locator
    netWorth:Locator
    netChange:Locator
    monthlyincome:Locator
    expenses:Locator
    transferMoney:Locator
    sendMoney:Locator
    payBill:Locator
    logout:Locator

    constructor(page:Page){
        this.page=page 
        this.welcomeMsg=this.page.getByTestId('dashboard-welcome-message')
        this.themeChangeToDark=this.page.getByTitle('Switch to dark mode')
        this.themeChangeToLight=this.page.getByTitle('Switch to light mode')
        this.lightThemeOnPage=this.page.getByTitle('Switch to dark mode')
        this.darkThemeOnPage=this.page.getByTitle('Switch to light mode')
        this.netWorth=this.page.getByTestId('stat-card-net-worth-value')
        this.netChange=this.page.getByTestId('stat-card-value')
        this.monthlyincome=this.page.getByLabel('Monthly income amount')
        this.expenses=this.page.locator('.text-xl.font-bold.text-rose-600')
        this.transferMoney=this.page.getByTestId('quick-action-transfer')
        this.sendMoney=this.page.getByTestId('quick-action-send-money')
        this.payBill=this.page.getByTestId('quick-action-bill-pay') 
        this.logout=this.page.getByText("Logout")
    }
 async verifyDashboardPage(){
   const welcomeText = await this.welcomeMsg
 }
 async clickOnThemeChangeToDark(){
    await this.themeChangeToDark.click()
 }
 async clickOnThemeChangeToLight(){
    await this.themeChangeToLight.click()
 }
 async clickOnLogout(){
    await this.logout.click()
 }
}