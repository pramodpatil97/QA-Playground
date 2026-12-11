import { test, expect } from "@playwright/test";
import { loginPage } from "../pages/loginPage";
import data from "../testData/loginPage.json"

test.describe('Login page testcases',()=>{

let lp :  loginPage
test.beforeEach(async({page})=>{
    lp = new loginPage(page)
    await lp.navigateToUrl(data.url)
});

test('Suceessfully login to app',async({page})=>{
    await lp.loginToApp(data.username,data.password)
    await expect(lp.logout).toBeVisible();
});

test("invalid login to app",async({page})=>{
  await lp.loginToApp(data.invalidUser,data.password);
  await expect(lp.loginErrorMsg).toHaveText(data.invalidUserError);
});

test("locked account login to app",async({page})=>{
  await lp.loginToApp(data.lockedUsername,data.password);
  await expect(lp.loginErrorMsg).toHaveText(data.lockedUserError);
});
test("empty username and password login to app",async({page})=>{
  await lp.loginToApp(data.emptyUsername,data.emptyPassword);
  await expect(lp.emptyFieldsError).toHaveText(data.emptyFieldsError);
});
test("empty password login to app",async({page})=>{
  await lp.loginToApp(data.username,data.emptyPassword);
  await expect(lp.emptyPasswordError).toHaveText(data.emptyPasswordError);
});
test("empty username and valid password login to app",async({page})=>{
  await lp.loginToApp(data.emptyUsername,data.password);
  await expect(lp.emptyFieldsError).toHaveText(data.emptyFieldsError);
});
});