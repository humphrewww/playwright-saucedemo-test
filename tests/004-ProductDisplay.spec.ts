import { test, expect } from "@playwright/test";
import { loginCredentials } from "../utils/login_credentials";

test("Product Display", async ({ page }) => {
  console.log("--- Starting Product Display test ---");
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

  //Expect that all inventory item has image, description, and price
  const inventoryItems = page.locator(".inventory_item");
  const inventoryItemCount = await inventoryItems.count();
  console.log(`Inventory Items Found: ${inventoryItemCount}`);

  for (let i = 0; i < inventoryItemCount; i++) {
    const inventoryItem = page.locator(".inventory_item").nth(i);
    const image = inventoryItem.locator("img.inventory_item_img");
    const description = inventoryItem.locator(".inventory_item_desc");
    const price = inventoryItem.locator(".inventory_item_price");
    console.log(`Inventory Item ${i + 1}:`);
    await expect(image).toBeVisible();
    console.log(`Description: ${await description.textContent()}`);
    console.log(`Price: ${await price.textContent()}`);
  }

  console.log("--- Product Display test finished ---");
});
