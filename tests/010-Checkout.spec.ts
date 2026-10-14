import { test, expect } from "@playwright/test";
import { loginCredentials, checkoutInfo } from "../utils/login_credentials";

test("Checkout", async ({ page }) => {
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

  //Add one product in the cart
  console.log("Adding one item in the cart...");
  await page.locator(".btn_primary.btn_small.btn_inventory").first().click();
  await page.locator(".shopping_cart_link").click();
  await expect(page).toHaveURL(/.*cart\.html/);

  //Verify cart has all products
  console.log("Verifying cart has all products...");
  const cartItems = page.locator(".cart_item");
  const cartCount = await cartItems.count();
  console.log(`Assertion Message: Cart has ${cartCount} products`);
  await expect(cartItems).toHaveCount(1);

  //Click Checkout button
  console.log("Checkout...");
  await page.locator("#checkout").click();
  await expect(page).toHaveURL(/.*checkout-step-one.html/);

  //Fill the checkout information
  console.log("Filling checkout information...");
  await page.locator("#first-name").fill(checkoutInfo.firstName);
  await page.locator("#last-name").fill(checkoutInfo.lastName);
  await page.locator("#postal-code").fill(checkoutInfo.postalCode);

  //Click Continue button
  console.log("Continue...");
  await page.locator("#continue").click();
  await expect(page).toHaveURL(/.*checkout-step-two.html/);

  //Verify the checkout information
  console.log("Verifying checkout information...");
  const checkoutItems = page.locator(".cart_item");
  const checkoutCount = await checkoutItems.count();
  console.log(`Assertion Message: Cart has ${checkoutCount} products`);
  await expect(checkoutItems).toHaveCount(1);

  //Finish Checkout
  console.log("Finish Checkout...");
  await page.locator("#finish").click();
  await expect(page).toHaveURL(/.*checkout-complete.html/);

  //Verify Thank you message
  console.log("Verifying Thank you message...");
  const thankYouMessage = page.locator(".complete-header");
  await expect(thankYouMessage).toHaveText("Thank you for your order!");

  //Back to homepage
  console.log("Back to homepage...");
  await page.locator("#back-to-products").click();
  await expect(page).toHaveURL(/.*inventory\.html/);
});
