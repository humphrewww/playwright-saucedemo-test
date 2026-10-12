import { test, expect } from "@playwright/test";
import { loginCredentials } from "../utils/login_credentials";

test("Number of Carts", async ({ page }) => {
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
  //Cart badge locator
  const cartBadge = page.locator('[data-test="shopping-cart-badge"]');

  //Verify cart badge is initially hidden/not present
  console.log("Verifying shopping cart badge is initially hidden...");
  await expect(cartBadge).toBeHidden();

  //Get the total number of items
  console.log("Getting the total number of items...");
  const totalNumberOfItems = page.locator(".inventory_item");
  const numberOfItems = await totalNumberOfItems.count();
  console.log(`Total number of items: ${numberOfItems}`);

  //Add items to cart and verify badge increments
  console.log("Adding items to cart and verifying badge increments...");
  for (let i = 0; i < numberOfItems; i++) {
    const item = totalNumberOfItems.nth(i);
    const addToCartButton = item.locator('button[data-test^="add-to-cart"]');
    await addToCartButton.click();

    const expectedCount = (i + 1).toString();
    console.log(`Added item ${i + 1}. Verifying cart badge increments to ${expectedCount}...`);
    await expect(cartBadge).toBeVisible();
    await expect(cartBadge).toHaveText(expectedCount);
  }

  //Remove items from cart on inventory page and verify badge decrements/disappears
  console.log("Removing items from cart and verifying badge decrements/disappears...");
  for (let i = 0; i < numberOfItems; i++) {
    const item = totalNumberOfItems.nth(i);
    const removeButton = item.locator('button[data-test^="remove"]');
    await removeButton.click();

    const remainingCount = numberOfItems - (i + 1);
    if (remainingCount > 0) {
      const expectedCount = remainingCount.toString();
      console.log(`Removed item ${i + 1}. Verifying cart badge decrements to ${expectedCount}...`);
      await expect(cartBadge).toHaveText(expectedCount);
    } else {
      console.log("Removed last item. Verifying cart badge disappears/is hidden...");
      await expect(cartBadge).toBeHidden();
    }
  }

  //Also verify from the cart page
  console.log("Adding items to verify badge decrement/disappearance from cart page...");
  //Add two items
  await totalNumberOfItems.nth(0).locator('button[data-test^="add-to-cart"]').click();
  await expect(cartBadge).toHaveText("1");
  await totalNumberOfItems.nth(1).locator('button[data-test^="add-to-cart"]').click();
  await expect(cartBadge).toHaveText("2");

  //Navigate to shopping cart page
  console.log("Navigating to shopping cart page...");
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");

  //Remove first item in cart page and verify badge decrements to 1
  console.log("Removing an item on cart page and verifying badge decrements to 1...");
  await page.locator('.cart_item button[data-test^="remove"]').first().click();
  await expect(cartBadge).toHaveText("1");

  //Remove second item in cart page and verify badge disappears
  console.log("Removing the last item on cart page and verifying badge disappears...");
  await page.locator('.cart_item button[data-test^="remove"]').first().click();
  await expect(cartBadge).toBeHidden();

  console.log("--- Number of Carts test finished ---");
});
