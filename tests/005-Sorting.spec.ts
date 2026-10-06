import { test, expect } from "@playwright/test";
import { loginCredentials } from "../utils/login_credentials";

test("Sorting", async ({ page }) => {
  console.log("--- Starting Sorting test ---");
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

  //Check sorting from Z to A
  console.log("Sorting from Z to A...");
  await page.locator("[data-test='product-sort-container']").selectOption("za");
  await page.waitForTimeout(3000);

  // Extract all inventory item names at once into an array
  console.log("Verifying items sorted from Z to A...");
  let itemNames = await page.locator(".inventory_item_name").allTextContents();

  console.log(`Inventory Items Found: ${itemNames.length}`);
  itemNames.forEach((name, index) => {
    console.log(`Inventory Item ${index + 1}: ${name}`);
  });

  // Create a copy of the array and sort it in descending order (Z to A)
  let expectedSortedNames = [...itemNames].sort((a, b) => b.localeCompare(a));

  // Compare the actual DOM order against the expected sorted order
  let isSorted =
    JSON.stringify(itemNames) === JSON.stringify(expectedSortedNames);

  // Display the result
  if (isSorted) {
    console.log("✅ Success: Items are correctly sorted from Z to A.");
  } else {
    console.error("❌ Failure: Items are NOT sorted correctly.");
    console.log("Expected Order:", expectedSortedNames);
    console.log("Actual Order:", itemNames);
  }

  //Check sorting from A to Z
  console.log("Sorting from A to Z...");
  await page.locator("[data-test='product-sort-container']").selectOption("az");
  await page.waitForTimeout(3000);

  // Extract all inventory item names at once into an array
  console.log("Verifying items sorted from A to Z...");
  itemNames = await page.locator(".inventory_item_name").allTextContents();

  console.log(`Inventory Items Found: ${itemNames.length}`);
  itemNames.forEach((name, index) => {
    console.log(`Inventory Item ${index + 1}: ${name}`);
  });

  // Create a copy of the array and sort it in ascending order (A to Z)
  expectedSortedNames = [...itemNames].sort((a, b) => a.localeCompare(b));

  // Compare the actual DOM order against the expected sorted order
  isSorted = JSON.stringify(itemNames) === JSON.stringify(expectedSortedNames);

  // Display the result
  if (isSorted) {
    console.log("✅ Success: Items are correctly sorted from A to Z.");
  } else {
    console.error("❌ Failure: Items are NOT sorted correctly.");
    console.log("Expected Order:", expectedSortedNames);
    console.log("Actual Order:", itemNames);
  }

  //Check sorting from High to Low
  console.log("Sorting from High to Low...");
  await page
    .locator("[data-test='product-sort-container']")
    .selectOption("hilo");
  await page.waitForTimeout(3000);

  // Extract all inventory item prices at once into an array
  console.log("Verifying items sorted from High to Low...");
  let itemPricesText = await page
    .locator(".inventory_item_price")
    .allTextContents();
  let itemPrices = itemPricesText.map((price) =>
    parseFloat(price.replace("$", "")),
  );

  console.log(`Inventory Items Found: ${itemPrices.length}`);
  itemPrices.forEach((price, index) => {
    console.log(`Inventory Item ${index + 1}: $${price}`);
  });

  // Create a copy of the array and sort it in descending order (High to Low)
  let expectedSortedPrices = [...itemPrices].sort((a, b) => b - a);

  // Compare the actual DOM order against the expected sorted order
  let isPricesSorted =
    JSON.stringify(itemPrices) === JSON.stringify(expectedSortedPrices);

  // Display the result
  if (isPricesSorted) {
    console.log("✅ Success: Items are correctly sorted from High to Low.");
  } else {
    console.error("❌ Failure: Items are NOT sorted correctly.");
    console.log("Expected Order:", expectedSortedPrices);
    console.log("Actual Order:", itemPrices);
  }

  //Check sorting from Low to High
  console.log("Sorting from Low to High...");
  await page
    .locator("[data-test='product-sort-container']")
    .selectOption("lohi");
  await page.waitForTimeout(3000);

  // Extract all inventory item prices at once into an array
  console.log("Verifying items sorted from Low to High...");
  itemPricesText = await page
    .locator(".inventory_item_price")
    .allTextContents();
  itemPrices = itemPricesText.map((price) =>
    parseFloat(price.replace("$", "")),
  );

  console.log(`Inventory Items Found: ${itemPrices.length}`);
  itemPrices.forEach((price, index) => {
    console.log(`Inventory Item ${index + 1}: $${price}`);
  });

  // Create a copy of the array and sort it in ascending order (Low to High)
  expectedSortedPrices = [...itemPrices].sort((a, b) => a - b);

  // Compare the actual DOM order against the expected sorted order
  isPricesSorted =
    JSON.stringify(itemPrices) === JSON.stringify(expectedSortedPrices);

  // Display the result
  if (isPricesSorted) {
    console.log("✅ Success: Items are correctly sorted from Low to High.");
  } else {
    console.error("❌ Failure: Items are NOT sorted correctly.");
    console.log("Expected Order:", expectedSortedPrices);
    console.log("Actual Order:", itemPrices);
  }

  console.log("--- Sorting test finished ---");
});
