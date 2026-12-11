import { expect, test } from "@playwright/test";
import { accountsPage } from "../pages/accountsPage";
import data from "../testData/dashboardPage.json";

test.describe("Accounts page", () => {
  let accountPage: accountsPage;
  let ownedAccountNames: string[];

  test.beforeEach(async ({ page }) => {
    accountPage = new accountsPage(page);
    ownedAccountNames = [];

    await page.goto(data.url);
    await page.getByRole("textbox", { name: "Username" }).fill(data.username);
    await page.getByRole("textbox", { name: "Password" }).fill(data.password);
    const dashboardLoaded = page.waitForURL("**/bank/dashboard");
    await page.getByRole("button", { name: "Sign in to SecureBank" }).click();
    await dashboardLoaded;
    await accountPage.navigateToAccounts(data.url);
  });

  test.afterEach(async () => {
    for (const accountName of [...ownedAccountNames].reverse()) {
      await accountPage.deleteAccountIfPresent(accountName);
    }
  });

  function createUniqueAccountName(testTitle: string) {
    return `PW ${testTitle} ${Date.now()}`;
  }

  async function createAccount(accountName: string) {
    ownedAccountNames.push(accountName);
    await accountPage.openAddAccountDialog();
    await accountPage.fillNewAccountForm(accountName, "Savings", 250.75);
    await accountPage.submitNewAccount();
    await expect(accountPage.addAccountDialog).toBeHidden();
  }

  test("shows the accounts table and existing account details", async () => {
    await expect(accountPage.heading).toBeVisible();
    await expect(accountPage.accountsTable).toBeVisible();
    await expect(
      accountPage.accountsTable.getByRole("columnheader"),
    ).toHaveText(["Account", "Type", "Balance", "Status", "Actions"]);

    const checking = accountPage.accountRow("Everyday Checking");
    await expect(checking).toContainText("****4321");
    await expect(checking).toContainText("Checking");
    await expect(checking).toContainText("$4,250.00");
    await expect(checking).toContainText("Active");

    const savings = accountPage.accountRow("High-Yield Savings");
    await expect(savings).toContainText("****8765");
    await expect(savings).toContainText("Savings");
    await expect(savings).toContainText("$12,800.00");
    await expect(savings).toContainText("Active");
  });

  test("validates and creates an account", async () => {
    const accountName = createUniqueAccountName("create");

    await accountPage.openAddAccountDialog();
    await accountPage.submitNewAccount();
    await expect(accountPage.addAccountDialog.getByRole("alert")).toHaveText(
      "Please enter an account name.",
    );

    ownedAccountNames.push(accountName);
    await accountPage.fillNewAccountForm(accountName, "Savings", 250.75);
    await accountPage.submitNewAccount();

    const createdAccount = accountPage.accountRow(accountName);
    await expect(createdAccount).toBeVisible();
    await expect(createdAccount).toContainText("Savings");
    await expect(createdAccount).toContainText("$250.75");
    await expect(createdAccount).toContainText("Active");
  });

  test("edits an account without changing its balance", async () => {
    const accountName = createUniqueAccountName("edit");
    const updatedName = `${accountName} Updated`;
    await createAccount(accountName);

    await accountPage.openEditAccountDialog(accountName);
    await expect(
      accountPage.editAccountDialog.getByLabel("Account Name"),
    ).toHaveValue(accountName);
    await accountPage.saveAccountName(updatedName);
    ownedAccountNames.push(updatedName);

    const updatedAccount = accountPage.accountRow(updatedName);
    await expect(updatedAccount).toBeVisible();
    await expect(updatedAccount).toContainText("Savings");
    await expect(updatedAccount).toContainText("$250.75");
    await expect(
      accountPage.page.getByText(accountName, { exact: true }),
    ).toHaveCount(0);
  });

  test("cancels and confirms deletion of a test account", async () => {
    const accountName = createUniqueAccountName("delete");
    await createAccount(accountName);

    await accountPage.openDeleteConfirmation(accountName);
    await expect(accountPage.deleteAccountDialog).toContainText(accountName);
    await accountPage.cancelDelete();
    await expect(accountPage.accountRow(accountName)).toBeVisible();

    await accountPage.openDeleteConfirmation(accountName);
    await accountPage.confirmDelete();
    await expect(accountPage.accountRow(accountName)).toHaveCount(0);
  });

  test("views and filters account transactions", async () => {
    await accountPage.openAccountDetails("Everyday Checking");
    await expect(
      accountPage.page.getByRole("heading", { name: "Everyday Checking" }),
    ).toBeVisible();
    await expect(
      accountPage.page.getByText("****4321", { exact: true }),
    ).toBeVisible();
    await expect(accountPage.detailBalance).toHaveText("$4,250.00");
    await expect(accountPage.transactionTable).toBeVisible();
    await expect(accountPage.transactionRows).toHaveCount(10);

    await accountPage.searchTransactions("Direct Deposit");
    await expect(accountPage.transactionRows).toHaveCount(1);
    await expect(accountPage.transactionRows.first()).toContainText(
      "Direct Deposit",
    );
    await accountPage.searchTransactions("");

    await accountPage.filterTransactionsByType("Credits");
    await expect(accountPage.transactionRows).not.toHaveCount(0);
    await expect(accountPage.transactionRows.first()).toContainText("+$");
    await accountPage.filterTransactionsByType("Debits");
    await expect(accountPage.transactionRows).not.toHaveCount(0);
    await expect(accountPage.transactionRows.first()).toContainText("-$");
    await accountPage.filterTransactionsByType("All");

    await accountPage.filterTransactionsByDate("2026-06-22", "2026-06-22");
    await expect(accountPage.transactionRows).toHaveCount(1);
    await expect(accountPage.transactionRows.first()).toContainText(
      "Jun 22, 2026",
    );
  });

  test("sorts, paginates, and downloads account transactions", async () => {
    await accountPage.openAccountDetails("Everyday Checking");
    const firstRowBeforeSort = await accountPage.transactionRows
      .first()
      .innerText();

    await accountPage.sortTransactionsByDate();
    await expect(accountPage.transactionRows.first()).not.toHaveText(
      firstRowBeforeSort,
    );
    const firstRowBeforeAmountSort = await accountPage.transactionRows
      .first()
      .innerText();
    await accountPage.sortTransactionsByAmount();
    await expect(accountPage.transactionRows.first()).not.toHaveText(
      firstRowBeforeAmountSort,
    );

    await accountPage.goToNextTransactionPage();
    await expect(accountPage.paginationSummary).toHaveText(
      "Showing 11–12 of 12",
    );
    await accountPage.goToPreviousTransactionPage();
    await expect(accountPage.paginationSummary).toHaveText(
      "Showing 1–10 of 12",
    );

    const download = await accountPage.downloadTransactionsCsv();
    expect(download.suggestedFilename()).toMatch(/\.csv$/i);
    expect(await download.failure()).toBeNull();
  });
});
