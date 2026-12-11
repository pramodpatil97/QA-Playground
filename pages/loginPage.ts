import { Locator,Page } from "@playwright/test";
//https://qaplayground.com/bank/login
export class loginPage{
    page:Page
    username:Locator 
    password:Locator
    submit:Locator
    logout:Locator
    loginErrorMsg:Locator
    emptyFieldsError:Locator

    constructor(page:Page){
        this.page=page
        this.username=this.page.locator('#login-username')
        this.password=this.page.locator('#login-password')
        this.submit=this.page.getByRole('button',{name:'Sign In'})
        this.logout=this.page.getByText("Logout")
        this.loginErrorMsg=this.page.getByTestId("login-error-message")
        this.emptyFieldsError=this.page.getByText("Please enter your username.")
    }

async navigateToUrl(url:string){
    await this.page.goto(url)
}

async loginToApp(username:string,password:string){

await this.username.fill(username)
await this.password.fill(password)
await this.submit.click()

}

}