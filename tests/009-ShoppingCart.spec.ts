import { test, expect } from "@playwright/test";
import { loginCredentials } from "../utils/login_credentials";

test("Shopping Cart", async ({ page }) => {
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

  //Add all products to cart then navigate to cart
  console.log("Adding all products to cart...");
  const addToCartBtn = page.locator(".btn_primary.btn_small.btn_inventory");
  const count = await addToCartBtn.count();
  for (let i = 0; i < count; i++) {
    await addToCartBtn.first().click();
  }

  console.log("Navigating to cart...");
  await page.locator(".shopping_cart_link").click();
  await expect(page).toHaveURL(/.*cart\.html/);

  //Verify cart has all products
  console.log("Verifying cart has all products...");
  const cartItems = page.locator(".cart_item");
  const cartCount = await cartItems.count();
  console.log(`Assertion Message: Cart has ${cartCount} products`);
  await expect(cartItems).toHaveCount(6);

  //Remove all items from the cart and verify if all items were removed
  console.log("Verify if all the items were removed...");
  const removeBtn = page.locator('.cart_item button[data-test^="remove"]');
  const removeCount = await removeBtn.count();
  for (let i = 0; i < removeCount; i++) {
    await removeBtn.first().click();
  }
  await expect(cartItems).toHaveCount(0);
  console.log(
    `Assertion Message: Cart has ${await cartItems.count()} products`,
  );

  //Click Continue Shopping to go back in homepage
  console.log("Clicking Continue Shopping button...");
  await page.locator("#continue-shopping").click();
  await expect(page).toHaveURL(/.*inventory\.html/);
});
