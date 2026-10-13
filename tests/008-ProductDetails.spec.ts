import { test, expect } from "@playwright/test";
import { loginCredentials } from "../utils/login_credentials";

test("Product Details", async ({ page }) => {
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

  //Click each product title and verify navigation
  console.log("Clicking each product title and verifying navigation...");
  const productTitles = page.locator(".inventory_item_name");
  const count = await productTitles.count();

  for (let i = 0; i < count; i++) {
    //Re-query the locator using .nth(i) after navigation
    await productTitles.nth(i).click();
    //Verify navigation
    await expect(page).toHaveURL(/.*inventory-item\.html/);

    //Expect that the product has details(name, description, price, and image)
    const productDetailName = page.locator(".inventory_details_name");
    const productDetailDesc = page.locator(".inventory_details_desc");
    const productDetailPrice = page.locator(".inventory_details_price");
    const productDetailImage = page.locator(".inventory_details_img");

    console.log(`Verifying product details...`);
    await expect(productDetailName).toBeVisible();
    console.log(
      `Assertion Message: Product Name is ${productDetailName.innerText()}`,
    );
    await expect(productDetailDesc).toBeVisible();
    console.log(
      `Assertion Message: Product Description is ${productDetailDesc.innerText()}`,
    );
    await expect(productDetailPrice).toBeVisible();
    console.log(
      `Assertion Message: Product Price is ${productDetailPrice.innerText()}`,
    );
    await expect(productDetailImage).toBeVisible();
    console.log(`Assertion Message: Product Image is visible`);

    //Click 'Add to Cart' then 'Remove' button
    const addToCartBtn = page.locator(".btn_primary.btn_small.btn_inventory");
    const removeBtn = page.locator(".btn_secondary.btn_small.btn_inventory");

    console.log(`Clicking Add to Cart button...`);
    await addToCartBtn.click();
    console.log(`Verifying Remove button is visible...`);
    await expect(removeBtn).toBeVisible();
    console.log(`Clicking Remove button...`);
    await removeBtn.click();
    console.log(`Verifying Add to Cart button is visible...`);
    await expect(addToCartBtn).toBeVisible();

    //Return to the inventory catalog
    console.log(`Returning to inventory catalog...`);
    const backToProduct = page.locator(".inventory_details_back_button");
    await backToProduct.click();
    await expect(page).toHaveURL(/.*inventory\.html/);
  }
});
