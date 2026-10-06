import { test, expect } from "@playwright/test";
import { loginCredentials } from "../utils/login_credentials";

test("Add to Cart", async ({ page }) => {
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

  //Add all items to cart
  console.log("Adding all items to cart...");

  const items = [
    "sauce-labs-backpack",
    "sauce-labs-bike-light",
    "sauce-labs-bolt-t-shirt",
    "sauce-labs-fleece-jacket",
    "sauce-labs-onesie",
    "test-all-the-things-t-shirt",
  ];

  for (const item of items) {
    await page.locator(`[data-test="add-to-cart-${item}"]`).click();
  }

  await page.waitForTimeout(3000);
});
