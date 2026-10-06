import { test, expect } from "@playwright/test";
import { loginCredentials } from "../utils/login_credentials";

test("Logout", async ({ page }) => {
  console.log("--- Starting Logout test ---");
  //Navigate to Sauce Demo
  console.log("Navigating to Sauce Demo...");
  await page.goto("https://www.saucedemo.com/");
  await page.waitForTimeout(500);

  //Login using standard_user account
  console.log("Entering username...");
  await page.locator("#user-name").fill(loginCredentials.usernames.standard);

  //Fill the password
  console.log("Entering password...");
  await page.locator("#password").fill(loginCredentials.password);

  //Click Login Button
  console.log("Clicking login button...");
  await page.locator(".submit-button.btn_action").click();
  await page.waitForTimeout(500);

  //Expect to have the link on the homepage
  console.log("Verifying navigation to inventory page...");
  console.log(`Assertion Message: URL is ${page.url()}`);
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

  //Click the Menu Button
  console.log("Clicking the menu button...");
  await page.locator("#react-burger-menu-btn").click();
  await page.waitForTimeout(1000);

  //Click the Logout Button
  console.log("Clicking the logout button...");
  await page.locator("#logout_sidebar_link").click();
  await page.waitForTimeout(2000);

  //Expect to have the link on the login page
  console.log("Verifying successful logout redirect...");
  console.log(`Assertion Message: URL is ${page.url()}`);
  await expect(page).toHaveURL("https://www.saucedemo.com/");
  await page.waitForTimeout(3000);
  console.log("--- Logout test finished ---");
});
