# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginPageTest.spec.ts >> Login page testcases >> empty password login to app
- Location: tests\loginPageTest.spec.ts:31:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByText('Please enter your username.')
Expected: "Please enter your username."
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" getByText('Please enter your username.') with timeout 5000ms
  - waiting for getByText('Please enter your username.')

```

```yaml
- link "Skip to content":
  - /url: "#main-content"
- main:
  - heading "SecureBank" [level=1]
  - paragraph: Sign in to your account
  - alert:
    - text: Please enter your password.
    - button "Dismiss error": ✕
  - form "Sign in form":
    - text: Username
    - textbox "Username":
      - /placeholder: Enter username
      - text: standard_user
    - text: Password
    - textbox "Password":
      - /placeholder: Enter password
    - button "Show password"
    - checkbox "Remember me"
    - text: Remember me
    - button "Sign in to SecureBank": Sign In
  - link "Forgot password?":
    - /url: /bank/forgot-password
  - paragraph: Test credentials
  - table:
    - rowgroup:
      - row "Username Password Description":
        - columnheader "Username"
        - columnheader "Password"
        - columnheader "Description"
    - rowgroup:
      - row "standard_user Copy username standard_user bank_sauce Copy password for standard_user Full access":
        - cell "standard_user Copy username standard_user":
          - text: standard_user
          - button "Copy username standard_user"
        - cell "bank_sauce Copy password for standard_user":
          - text: bank_sauce
          - button "Copy password for standard_user"
        - cell "Full access"
      - row "locked_user Copy username locked_user bank_sauce Copy password for locked_user Locked account":
        - cell "locked_user Copy username locked_user":
          - text: locked_user
          - button "Copy username locked_user"
        - cell "bank_sauce Copy password for locked_user":
          - text: bank_sauce
          - button "Copy password for locked_user"
        - cell "Locked account"
      - row "frozen_user Copy username frozen_user bank_sauce Copy password for frozen_user Frozen — no transfers":
        - cell "frozen_user Copy username frozen_user":
          - text: frozen_user
          - button "Copy username frozen_user"
        - cell "bank_sauce Copy password for frozen_user":
          - text: bank_sauce
          - button "Copy password for frozen_user"
        - cell "Frozen — no transfers"
      - row "overdraft_user Copy username overdraft_user bank_sauce Copy password for overdraft_user Negative balance":
        - cell "overdraft_user Copy username overdraft_user":
          - text: overdraft_user
          - button "Copy username overdraft_user"
        - cell "bank_sauce Copy password for overdraft_user":
          - text: bank_sauce
          - button "Copy password for overdraft_user"
        - cell "Negative balance"
      - row "slow_user Copy username slow_user bank_sauce Copy password for slow_user Slow loading":
        - cell "slow_user Copy username slow_user":
          - text: slow_user
          - button "Copy username slow_user"
        - cell "bank_sauce Copy password for slow_user":
          - text: bank_sauce
          - button "Copy password for slow_user"
        - cell "Slow loading"
      - row "error_user Copy username error_user bank_sauce Copy password for error_user Wrong loan total":
        - cell "error_user Copy username error_user":
          - text: error_user
          - button "Copy username error_user"
        - cell "bank_sauce Copy password for error_user":
          - text: bank_sauce
          - button "Copy password for error_user"
        - cell "Wrong loan total"
      - row "admin_user Copy username admin_user admin_sauce Copy password for admin_user Admin view":
        - cell "admin_user Copy username admin_user":
          - text: admin_user
          - button "Copy username admin_user"
        - cell "admin_sauce Copy password for admin_user":
          - text: admin_sauce
          - button "Copy password for admin_user"
        - cell "Admin view"
- alert
- button "Send feedback or report an issue"
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import { loginPage } from "../pages/loginPage";
  3  | import data from "../testData/loginPage.json"
  4  | 
  5  | test.describe('Login page testcases',()=>{
  6  | 
  7  | let lp :  loginPage
  8  | test.beforeEach(async({page})=>{
  9  |     lp = new loginPage(page)
  10 |     await lp.navigateToUrl(data.url)
  11 | });
  12 | 
  13 | test('Suceessfully login to app',async({page})=>{
  14 |     await lp.loginToApp(data.username,data.password)
  15 |     await expect(lp.logout).toBeVisible();
  16 | });
  17 | 
  18 | test("invalid login to app",async({page})=>{
  19 |   await lp.loginToApp(data.invalidUser,data.password);
  20 |   await expect(lp.loginErrorMsg).toHaveText(data.invalidUserError);
  21 | });
  22 | 
  23 | test("locked account login to app",async({page})=>{
  24 |   await lp.loginToApp(data.lockedUsername,data.password);
  25 |   await expect(lp.loginErrorMsg).toHaveText(data.lockedUserError);
  26 | });
  27 | test("empty username and password login to app",async({page})=>{
  28 |   await lp.loginToApp(data.emptyUsername,data.emptyPassword);
  29 |   await expect(lp.emptyFieldsError).toHaveText(data.emptyFieldsError);
  30 | });
  31 | test("empty password login to app",async({page})=>{
  32 |   await lp.loginToApp(data.username,data.emptyPassword);
> 33 |   await expect(lp.emptyFieldsError).toHaveText(data.emptyFieldsError);
     |                                     ^ Error: expect(locator).toHaveText(expected) failed
  34 | });
  35 | test("empty username and valid password login to app",async({page})=>{
  36 |   await lp.loginToApp(data.emptyUsername,data.password);
  37 |   await expect(lp.emptyFieldsError).toHaveText(data.emptyFieldsError);
  38 | });
  39 | });
```