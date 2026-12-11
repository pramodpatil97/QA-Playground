import { Download, Locator, Page } from "@playwright/test";

export type AccountType = "Checking" | "Savings" | "Credit";

export class accountsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly accountsTable: Locator;
  readonly addAccountButton: Locator;
  readonly transactionTable: Locator;
  readonly transactionRows: Locator;
  readonly detailBalance: Locator;
  readonly transactionSearch: Locator;
  readonly fromDate: Locator;
  readonly toDate: Locator;
  readonly transactionPagination: Locator;
  readonly paginationSummary: Locator;
  readonly downloadCsvButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "My Accounts" });
    this.accountsTable = page.getByRole("table", { name: "Accounts" });
    this.addAccountButton = page.getByRole("button", {
      name: "Add Account",
      exact: true,
    });
    this.transactionTable = page.getByRole("table", {
      name: "Account transactions",
    });
    this.transactionRows = this.transactionTable.locator("tbody tr");
    this.detailBalance = page.getByTestId("account-detail-balance");
    this.transactionSearch = page.getByRole("textbox", { name: "Search" });
    this.fromDate = page.getByRole("textbox", { name: "From" });
    this.toDate = page.getByRole("textbox", { name: "To" });
    this.transactionPagination = page.getByRole("navigation", {
      name: "Transaction pagination",
    });
    this.paginationSummary = this.transactionPagination.getByText(/Showing/);
    this.downloadCsvButton = page.getByRole("button", {
      name: "Download CSV",
    });
  }

  async navigateToAccounts(loginUrl: string) {
    await this.page.goto(new URL("/bank/accounts", loginUrl).toString());
  }

  accountRow(accountName: string) {
    return this.accountsTable
      .getByRole("row")
      .filter({ hasText: accountName });
  }

  async openAddAccountDialog() {
    await this.addAccountButton.click();
  }

  get addAccountDialog() {
    return this.page.getByRole("dialog", { name: "Add New Account" });
  }

  async fillNewAccountForm(
    name: string,
    type: AccountType,
    balance: number,
  ) {
    await this.addAccountDialog.getByLabel("Account Name").fill(name);
    await this.addAccountDialog
      .getByRole("combobox", { name: "Account Type" })
      .click();
    await this.page.getByRole("option", { name: type, exact: true }).click();
    await this.addAccountDialog
      .getByRole("spinbutton")
      .fill(balance.toFixed(2));
    await this.addAccountDialog
      .getByRole("checkbox", {
        name: "I accept the terms and conditions",
      })
      .check();
  }

  async submitNewAccount() {
    await this.addAccountDialog
      .getByRole("button", { name: "Add Account", exact: true })
      .click();
  }

  async openEditAccountDialog(accountName: string) {
    await this.accountRow(accountName)
      .getByRole("button", { name: `Edit ${accountName}` })
      .click();
  }

  get editAccountDialog() {
    return this.page.getByRole("dialog", { name: "Edit Account" });
  }

  async saveAccountName(newName: string) {
    await this.editAccountDialog.getByLabel("Account Name").fill(newName);
    await this.editAccountDialog
      .getByRole("button", { name: "Save Changes" })
      .click();
  }

  async openAccountDetails(accountName: string) {
    await this.accountRow(accountName)
      .getByRole("button", { name: "View", exact: true })
      .click();
  }

  async openDeleteConfirmation(accountName: string) {
    await this.accountRow(accountName)
      .getByRole("button", { name: `Delete ${accountName}` })
      .click();
  }

  get deleteAccountDialog() {
    return this.page.getByRole("dialog", { name: "Delete Account" });
  }

  async cancelDelete() {
    await this.deleteAccountDialog
      .getByRole("button", { name: "Cancel", exact: true })
      .click();
  }

  async confirmDelete() {
    await this.deleteAccountDialog
      .getByRole("button", { name: "Delete Account", exact: true })
      .click();
  }

  async deleteAccountIfPresent(accountName: string) {
    const row = this.accountRow(accountName);
    if ((await row.count()) === 0) {
      return;
    }

    await this.openDeleteConfirmation(accountName);
    await this.confirmDelete();
    await row.waitFor({ state: "detached" });
  }

  async searchTransactions(searchText: string) {
    await this.transactionSearch.fill(searchText);
  }

  async filterTransactionsByType(type: "All" | "Credits" | "Debits") {
    await this.page.getByRole("button", { name: type, exact: true }).click();
  }

  async filterTransactionsByDate(from: string, to: string) {
    await this.fromDate.fill(from);
    await this.toDate.fill(to);
  }

  async sortTransactionsByDate() {
    await this.transactionTable
      .getByRole("columnheader", { name: "Date" })
      .click();
  }

  async sortTransactionsByAmount() {
    await this.transactionTable
      .getByRole("columnheader", { name: /Amount/ })
      .click();
  }

  async goToNextTransactionPage() {
    await this.transactionPagination
      .getByRole("button", { name: "Next page" })
      .click();
  }

  async goToPreviousTransactionPage() {
    await this.transactionPagination
      .getByRole("button", { name: "Previous page" })
      .click();
  }

  async downloadTransactionsCsv(): Promise<Download> {
    const download = this.page.waitForEvent("download");
    await this.downloadCsvButton.click();
    return download;
  }
}