import { test, expect } from "@playwright/test";

test("Login", async ({ page }) => {
  //Navigate to Sauce Demo
  await page.goto("https://www.saucedemo.com/");

  //Login using standard_user account
  await page.locator("#user-name").fill("standard_user");
});
