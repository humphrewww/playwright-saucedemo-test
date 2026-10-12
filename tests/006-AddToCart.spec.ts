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
    "test.allthethings()-t-shirt-(red)",
  ];

  for (const item of items) {
    await page.locator(`[data-test="add-to-cart-${item}"]`).click();
  }

  // Assert the cart badge shows the correct number of items
  console.log("Verifying cart badge count...");
  const cartBadgeAfterAdding = page.locator(
    '[data-test="shopping-cart-badge"]',
  );
  await expect(cartBadgeAfterAdding).toHaveText(items.length.toString());

  await page.waitForTimeout(3000);

  // Removing the items in the cart
  console.log("Removing all items from cart...");
  for (const item of items) {
    await page.locator(`[data-test="remove-${item}"]`).click();
  }

  // Assert the cart badge is removed when the cart is empty
  console.log("Verifying cart badge is removed...");
  const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  await expect(cartBadge).toBeHidden();
});
