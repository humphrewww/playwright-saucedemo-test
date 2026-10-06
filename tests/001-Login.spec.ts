import { test, expect } from "@playwright/test";
import { loginCredentials } from "../utils/login_credentials";

test("Valid Login", async ({ page }) => {
  console.log("--- Starting Valid Login test ---");
  //Navigate to Sauce Demo
  console.log("Navigating to Sauce Demo...");
  await page.goto("https://www.saucedemo.com/");

  //Login using standard_user account
  console.log("Entering username...");
  await page.locator("#user-name").fill(loginCredentials.usernames.standard);

  //Fill the password
  console.log("Entering password...");
  await page.locator("#password").fill(loginCredentials.password);

  //Click Login Button
  console.log("Clicking login button...");
  await page.locator(".submit-button.btn_action").click();

  //Expect to have the link on the homepage
  console.log("Verifying navigation to inventory page...");
  console.log(`Assertion Message: URL is ${page.url()}`);
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  await page.waitForTimeout(3000);
  console.log("--- Valid Login test finished ---");
});

test("Invalid Login", async ({ page }) => {
  console.log("--- Starting Invalid Login test ---");
  //Navigate to Sauce Demo
  console.log("Navigating to Sauce Demo...");
  await page.goto("https://www.saucedemo.com/");

  //Login using invalid credentials
  console.log("Entering invalid username and password...");
  await page.locator("#user-name").fill(loginCredentials.usernames.invalid);
  await page.locator("#password").fill(loginCredentials.invalidPassword);
  console.log("Clicking login button...");
  await page.locator(".submit-button.btn_action").click();

  //Expect to have the error message
  console.log("Verifying error message appears...");
  const errorMessage = page.locator('[data-test="error"]');
  const actualErrorText1 = await errorMessage.innerText();
  console.log(`Assertion Message: ${actualErrorText1}`);
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );
  await page.waitForTimeout(3000);
  console.log("--- Invalid Login test finished ---");
});

test("Empty Username", async ({ page }) => {
  console.log("--- Starting Empty Username test ---");
  //Navigate to Sauce Demo
  console.log("Navigating to Sauce Demo...");
  await page.goto("https://www.saucedemo.com/");

  //Fill the password
  console.log("Entering password without username...");
  await page.locator("#password").fill(loginCredentials.password);

  //Proceed to Login Button without username
  console.log("Clicking login button...");
  await page.locator(".submit-button.btn_action").click();

  //Expect to have the error message
  console.log("Verifying empty username error message...");
  const errorMessage = page.locator('[data-test="error"]');
  const actualErrorText2 = await errorMessage.innerText();
  console.log(`Assertion Message: ${actualErrorText2}`);
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText("Epic sadface: Username is required");
  await page.waitForTimeout(3000);
  console.log("--- Empty Username test finished ---");
});

test("Empty Password", async ({ page }) => {
  console.log("--- Starting Empty Password test ---");
  //Navigate to Sauce Demo
  console.log("Navigating to Sauce Demo...");
  await page.goto("https://www.saucedemo.com/");

  //Fill the username
  console.log("Entering username without password...");
  await page.locator("#user-name").fill(loginCredentials.usernames.standard);

  //Proceed to Login Button without password
  console.log("Clicking login button...");
  await page.locator(".submit-button.btn_action").click();

  //Expect to have the error message
  console.log("Verifying empty password error message...");
  const errorMessage = page.locator('[data-test="error"]');
  const actualErrorText3 = await errorMessage.innerText();
  console.log(`Assertion Message: ${actualErrorText3}`);
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText("Epic sadface: Password is required");
  await page.waitForTimeout(3000);
  console.log("--- Empty Password test finished ---");
});

test("Locked Out User", async ({ page }) => {
  console.log("--- Starting Locked Out User test ---");
  //Navigate to Sauce Demo
  console.log("Navigating to Sauce Demo...");
  await page.goto("https://www.saucedemo.com/");

  //Fill out the username
  console.log("Entering locked out username...");
  await page.locator("#user-name").fill(loginCredentials.usernames.lockedOut);

  //Fill the password
  console.log("Entering password...");
  await page.locator("#password").fill(loginCredentials.password);

  //Click Login Button
  console.log("Clicking login button...");
  await page.locator(".submit-button.btn_action").click();

  //Expect to have error message
  console.log("Verifying locked out error message...");
  const errorMessage = page.locator('[data-test="error"]');
  const actualErrorText4 = await errorMessage.innerText();
  console.log(`Assertion Message: ${actualErrorText4}`);
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText(
    "Epic sadface: Sorry, this user has been locked out.",
  );
  await page.waitForTimeout(3000);
  console.log("--- Locked Out User test finished ---");
});
