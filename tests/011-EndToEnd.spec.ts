import { test, expect } from "@playwright/test";
import { loginCredentials, checkoutInfo } from "../utils/login_credentials";

test("End To End Flow", async ({ page }) => {
  // 1. Navigate and Login
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill(loginCredentials.usernames.standard);
  await page.locator("#password").fill(loginCredentials.password);
  await page.locator("#login-button").click();
  await expect(page).toHaveURL(/.*inventory\.html/);

  // 2. Add all items to cart
  const addButtons = page.locator(".btn_primary.btn_inventory");
  const count = await addButtons.count();

  for (let i = 0; i < count; i++) {
    await addButtons.first().click();
  }

  // 3. Verify cart badge and navigate to cart
  const cartLink = page.locator(".shopping_cart_link");
  await expect(cartLink).toHaveText(String(count));
  await cartLink.click();
  await expect(page).toHaveURL(/.*cart\.html/);

  // 4. Verify cart items have name, description, and price
  const cartList = page.locator('[data-test="cart-list"]');
  for (const field of [
    "inventory-item-name",
    "inventory-item-desc",
    "inventory-item-price",
  ]) {
    await expect(cartList.locator(`[data-test="${field}"]`)).toHaveCount(count);
  }

  // 5. Proceed to checkout step 1
  const checkoutButton = page.getByRole("button", { name: "Checkout" });
  await checkoutButton.click();
  await expect(page).toHaveURL(/.*checkout-step-one\.html/);

  // 6. Fill out the credentials and continue
  await page.getByLabel("First Name").fill(checkoutInfo.firstName);
  await page.getByLabel("Last Name").fill(checkoutInfo.lastName);
  await page.getByLabel("Zip/Postal Code").fill(checkoutInfo.postalCode);

  // 7. Proceed to checkout step 2
  const continueButton = page.locator('[data-test="continue"]');
  await continueButton.click();
  await expect(page).toHaveURL(/.*checkout-step-two\.html/);

  // 8. Verify if there will be Payment Info, Shipping Info, and Price Total
  const summaryInfo = page.locator(".summary_info");
  for (const field of [
    "payment-info-label",
    "payment-info-value",
    "shipping-info-label",
    "shipping-info-value",
    "total-info-label",
    "subtotal-label",
    "tax-label",
    "total-label",
  ]) {
    await expect(summaryInfo.locator(`[data-test="${field}"]`)).toBeVisible();
  }

  // 9. Finish checkout
  const finishButton = page.locator('[data-test="finish"]');
  await finishButton.click();

  await expect(page).toHaveURL(/.*checkout-complete\.html/);
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();

  // 10. Download PDF for order details and verify download success
  const downloadPromise = page.waitForEvent("download");
  await page.locator('[data-test="generate-pdf-order"]').click();
  const download = await downloadPromise;

  expect(await download.failure()).toBeNull();
  expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
});
