import {test,expect} from '@playwright/test'
import { loginPage } from '../pages/loginPage'
import { dashboardPage } from '../pages/dashboardPage'
import { ExcelUtils } from '../utils/excelUtils'
import path from 'node:path'

// take the filepath(where is my excel present) and sheetname(which sheet to be read)

const filepath = path.join(__dirname,'../testdata/loginPage.xlsx')
const sheetname = "validLogin"
// if a method is written with keyword as static 
// then it can be accessed using classname.methodname without creating any object of the class
let datas :any
try{
     datas = ExcelUtils.getExcelData(filepath,sheetname)
}catch(e){
    console.log(e);
}

let lp:loginPage
let dp:dashboardPage

test.beforeEach(async({page}) =>{

    lp = new loginPage(page)
    dp = new dashboardPage(page)
  
})
// we need to apply for of loop since excel has more than one sets of data 
for(let loginData of datas){
    test('login to app',async({page})=>{
    const lp =  new loginPage(page)
    await lp.navigateToUrl(loginData.url)
    await lp.loginToApp(loginData.username,loginData.password)
    await expect(lp.logout).toBeVisible()
})
}