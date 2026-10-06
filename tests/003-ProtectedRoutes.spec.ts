import { test, expect } from "@playwright/test";

test("Protected Routes", async ({ page }) => {
  console.log("--- Starting Protected Routes test ---");
  //Navigate to Sauce Demo Homepage without Login
  console.log("Navigating to Sauce Demo Homepage without Login...");
  await page.goto("https://www.saucedemo.com/inventory.html");
  await page.waitForTimeout(1000);

  //Expect to have error message
  console.log("Verifying error message...");
  const errorMessage = page.locator('[data-test="error"]');
  const actualErrorText = await errorMessage.innerText();
  console.log(`Assertion Message: ${actualErrorText}`);
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText(
    "Epic sadface: You can only access '/inventory.html' when you are logged in.",
  );
  await page.waitForTimeout(3000);
  console.log("--- Protected Routes test finished ---");
});
