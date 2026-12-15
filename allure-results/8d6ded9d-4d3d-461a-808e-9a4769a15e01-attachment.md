# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboardPageTest.spec.ts >> Verify Theme Change
- Location: tests\dashboardPageTest.spec.ts:20:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByTitle('Switch to dark mode')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#main-content"
  - main [ref=e3]:
    - generic [ref=e4]:
      - generic [ref=e5]:
        - link "SecureBank" [ref=e6] [cursor=pointer]:
          - /url: /bank/dashboard
        - generic [ref=e13]:
          - button "Switch to light mode" [active] [ref=e14] [cursor=pointer]
          - link "Notifications — 2 unread" [ref=e19] [cursor=pointer]:
            - /url: /bank/notifications
            - generic [aria-hidden] [ref=e23]: "2"
          - button "Logout" [ref=e24]
      - generic [ref=e26]:
        - navigation "Main navigation" [ref=e28]:
          - generic [ref=e29]:
            - paragraph [ref=e30]: Main
            - navigation [ref=e31]:
              - link "Dashboard" [ref=e32] [cursor=pointer]:
                - /url: /bank/dashboard
              - link "Accounts" [ref=e39] [cursor=pointer]:
                - /url: /bank/accounts
              - link "Transfer" [ref=e43] [cursor=pointer]:
                - /url: /bank/transfer
              - link "Send Money" [ref=e48] [cursor=pointer]:
                - /url: /bank/send-money
              - link "Bill Pay" [ref=e53] [cursor=pointer]:
                - /url: /bank/bill-pay
              - link "Transactions" [ref=e58] [cursor=pointer]:
                - /url: /bank/transactions
              - link "Apply Loan" [ref=e64] [cursor=pointer]:
                - /url: /bank/apply-loan
            - separator [ref=e68]
            - paragraph [ref=e69]: Account
            - navigation [ref=e70]:
              - link "Notifications 2 unread notifications" [ref=e71] [cursor=pointer]:
                - /url: /bank/notifications
                - generic [ref=e75]: Notifications
                - generic "2 unread notifications" [ref=e76]: "2"
              - link "Profile" [ref=e77] [cursor=pointer]:
                - /url: /bank/profile
              - link "Test Cases" [ref=e82] [cursor=pointer]:
                - /url: /bank/test-cases
          - separator [ref=e87]
          - generic [ref=e88]:
            - generic [aria-hidden] [ref=e89]: ST
            - generic [ref=e90]: standard_user
        - main [ref=e91]:
          - generic [ref=e92]:
            - generic [ref=e93]:
              - heading "Welcome back, Alex" [level=1] [ref=e94]
              - paragraph [ref=e95]: Here's your financial overview.
            - generic [ref=e96]:
              - generic [ref=e97]:
                - paragraph [ref=e103]: Total Net Worth
                - paragraph [ref=e104]: $17,050.00
                - paragraph [ref=e105]: Across 2 accounts
              - generic [ref=e106]:
                - paragraph [ref=e112]: Net Change
                - paragraph [ref=e113]: +$0.00
                - paragraph [ref=e114]: This month
              - generic [ref=e115]:
                - paragraph [ref=e121]: Income
                - paragraph [ref=e122]: +$0.00
                - paragraph [ref=e123]: This month
              - generic [ref=e124]:
                - paragraph [ref=e130]: Expenses
                - paragraph [ref=e131]: "-$0.00"
                - paragraph [ref=e132]: This month
            - region "Quick actions" [ref=e134]:
              - heading "Quick Actions" [level=2] [ref=e135]
              - generic [ref=e136]:
                - link [ref=e137] [cursor=pointer]:
                  - /url: /bank/transfer
                  - generic [ref=e142]:
                    - paragraph [ref=e143]: Transfer Money
                    - paragraph [ref=e144]: Move funds between your accounts
                - link [ref=e145] [cursor=pointer]:
                  - /url: /bank/send-money
                  - generic [ref=e150]:
                    - paragraph [ref=e151]: Send Money
                    - paragraph [ref=e152]: Pay someone externally
                - link [ref=e153] [cursor=pointer]:
                  - /url: /bank/bill-pay
                  - generic [ref=e158]:
                    - paragraph [ref=e159]: Pay a Bill
                    - paragraph [ref=e160]: Pay utilities and services
                - link [ref=e161] [cursor=pointer]:
                  - /url: /bank/apply-loan
                  - generic [ref=e165]:
                    - paragraph [ref=e166]: Apply for Loan
                    - paragraph [ref=e167]: Personal, auto, home & more
                - link [ref=e168] [cursor=pointer]:
                  - /url: /bank/transactions
                  - generic [ref=e174]:
                    - paragraph [ref=e175]: Transactions
                    - paragraph [ref=e176]: View all account activity
            - separator [ref=e177]
            - region "Recent transactions" [ref=e178]:
              - generic [ref=e179]:
                - heading "Recent Transactions" [level=2] [ref=e180]
                - button "View all" [ref=e181] [cursor=pointer]
              - table "Recent transactions" [ref=e183]:
                - rowgroup [ref=e184]:
                  - row [ref=e185]:
                    - columnheader "Date" [ref=e186]
                    - columnheader "Description" [ref=e187]
                    - columnheader "Category" [ref=e188]
                    - columnheader "Amount" [ref=e189]
                - rowgroup [ref=e190]:
                  - row [ref=e191]:
                    - cell [ref=e192]:
                      - time [ref=e193]: Jun 22, 2026
                    - cell "Direct Deposit — ACME Corp" [ref=e194]
                    - cell "Income" [ref=e195]
                    - cell "Transaction amount $3,200.00" [ref=e197]: +$3,200.00
                  - row [ref=e198]:
                    - cell [ref=e199]:
                      - time [ref=e200]: Jun 21, 2026
                    - cell "Whole Foods Market" [ref=e201]
                    - cell "Groceries" [ref=e202]
                    - cell "Transaction amount -$87.43" [ref=e204]: "-$87.43"
                  - row [ref=e205]:
                    - cell [ref=e206]:
                      - time [ref=e207]: Jun 20, 2026
                    - cell "City Electric Co." [ref=e208]
                    - cell "Utilities" [ref=e209]
                    - cell "Transaction amount -$124.50" [ref=e211]: "-$124.50"
                  - row [ref=e212]:
                    - cell [ref=e213]:
                      - time [ref=e214]: Jun 19, 2026
                    - cell "Amazon.com" [ref=e215]
                    - cell "Shopping" [ref=e216]
                    - cell "Transaction amount -$56.99" [ref=e218]: "-$56.99"
                  - row [ref=e219]:
                    - cell [ref=e220]:
                      - time [ref=e221]: Jun 18, 2026
                    - cell "Uber" [ref=e222]
                    - cell "Transport" [ref=e223]
                    - cell "Transaction amount -$18.75" [ref=e225]: "-$18.75"
  - alert [ref=e226]
  - button "Send feedback or report an issue" [ref=e227] [cursor=pointer]
```

# Test source

```ts
  1  | import { Locator,Page } from "@playwright/test";
  2  | //https://qaplayground.com/bank/login
  3  | export class dashboardPage{
  4  |     page:Page
  5  |     welcomeMsg:Locator 
  6  |     themeChange:Locator
  7  |     darkThemeOnPage:Locator
  8  |     lightThemeOnPage:Locator
  9  |     netWorth:Locator
  10 |     netChange:Locator
  11 |     monthlyincome:Locator
  12 |     expenses:Locator
  13 |     transferMoney:Locator
  14 |     sendMoney:Locator
  15 |     payBill:Locator
  16 |     logout:Locator
  17 | 
  18 |     constructor(page:Page){
  19 |         this.page=page 
  20 |         this.welcomeMsg=this.page.getByTestId('dashboard-welcome-message')
  21 |         this.themeChange=this.page.getByTitle('Switch to dark mode')
  22 |         this.lightThemeOnPage=this.page.getByTitle('Switch to dark mode')
  23 |         this.darkThemeOnPage=this.page.getByTitle('Switch to light mode')
  24 |         this.netWorth=this.page.getByTestId('stat-card-net-worth-value')
  25 |         this.netChange=this.page.getByTestId('stat-card-value')
  26 |         this.monthlyincome=this.page.getByLabel('Monthly income amount')
  27 |         this.expenses=this.page.locator('.text-xl.font-bold.text-rose-600')
  28 |         this.transferMoney=this.page.getByTestId('quick-action-transfer')
  29 |         this.sendMoney=this.page.getByTestId('quick-action-send-money')
  30 |         this.payBill=this.page.getByTestId('quick-action-bill-pay') 
  31 |         this.logout=this.page.getByText("Logout")
  32 |     }
  33 |  async verifyDashboardPage(){
  34 |    const welcomeText = await this.welcomeMsg
  35 |  }
  36 |  async clickOnThemeChange(){
> 37 |     await this.themeChange.click()
     |                            ^ Error: locator.click: Test timeout of 30000ms exceeded.
  38 |  }
  39 | }
```