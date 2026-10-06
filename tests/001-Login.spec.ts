import { test, expect } from "@playwright/test";
import { loginCredentials } from "../utils/login_credentials";

test("Valid Login", async ({ page }) => {
  //Navigate to Sauce Demo
  await page.goto("https://www.saucedemo.com/");

  //Login using standard_user account
  await page.locator("#user-name").fill(loginCredentials.usernames.standard);

  //Fill the password
  await page.locator("#password").fill(loginCredentials.password);

  //Click Login Button
  await page.locator(".submit-button.btn_action").click();

  //Expect to have the link on the homepage
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});

test("Invalid Login", async ({ page }) => {
  //Navigate to Sauce Demo
  await page.goto("https://www.saucedemo.com/");

  //Login using invalid credentials
  await page.locator("#user-name").fill(loginCredentials.usernames.invalid);
  await page.locator("#password").fill(loginCredentials.invalidPassword);
  await page.locator(".submit-button.btn_action").click();

  //Expect to have the error message
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );
});

test("Empty Username", async ({ page }) => {
  //Navigate to Sauce Demo
  await page.goto("https://www.saucedemo.com/");

  //Fill the password
  await page.locator("#password").fill(loginCredentials.password);

  //Proceed to Login Button without username
  await page.locator(".submit-button.btn_action").click();

  //Expect to have the error message
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText("Epic sadface: Username is required");
});

test("Empty Password", async ({ page }) => {
  //Navigate to Sauce Demo
  await page.goto("https://www.saucedemo.com/");

  //Fill the username
  await page.locator("#user-name").fill(loginCredentials.usernames.standard);

  //Proceed to Login Button without password
  await page.locator(".submit-button.btn_action").click();

  //Expect to have the error message
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText("Epic sadface: Password is required");
});

test("Locked Out User", async ({ page }) => {
  //Navigate to Sauce Demo
  await page.goto("https://www.saucedemo.com/");

  //Fill out the username
  await page.locator("#user-name").fill(loginCredentials.usernames.lockedOut);

  //Fill the password
  await page.locator("#password").fill(loginCredentials.password);

  //Click Login Button
  await page.locator(".submit-button.btn_action").click();

  //Expect to have error message
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText(
    "Epic sadface: Sorry, this user has been locked out.",
  );
});
