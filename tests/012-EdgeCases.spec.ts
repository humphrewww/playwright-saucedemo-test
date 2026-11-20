import { test, expect } from "@playwright/test";
import { loginCredentials } from "../utils/login_credentials";

test("Reset App State", async ({ page }) => {
  // Navigate and Login
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill(loginCredentials.usernames.standard);
  await page.locator("#password").fill(loginCredentials.password);
  await page.locator("#login-button").click();
  await expect(page).toHaveURL(/.*inventory\.html/);

  // Add all items to the cart
  const addButtons = page.locator(".btn_primary.btn_inventory");
  const count = await addButtons.count();

  for (let i = 0; i < count; i++) {
    await addButtons.first().click();
  }

  // Expect that the cart has all the items
  const cartLink = page.locator(".shopping_cart_link");
  await expect(cartLink).toHaveText(String(count));

  // Navigate to Hamburger Icon and click 'Reset App State'
  const hamburgerIcon = page.getByRole("button", { name: "Open Menu" });
  await hamburgerIcon.click();
  await expect(page.getByRole("button", { name: "Close Menu" })).toBeVisible();

  const reset = page.getByText("Reset App State");
  await reset.click();
  await expect(page.locator(".shopping_cart_link")).toHaveText("");
});

test("Problem User", async ({ page }) => {
  // Navigate and Login
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill(loginCredentials.usernames.problem);
  await page.locator("#password").fill(loginCredentials.password);
  await page.locator("#login-button").click();
  await expect(page).toHaveURL(/.*inventory\.html/);

  // 1. Verify broken images (all product images show the same 404 dog image)
  const productImages = page.locator("img.inventory_item_img");
  const imageCount = await productImages.count();
  for (let i = 0; i < imageCount; i++) {
    await expect(productImages.nth(i)).toHaveAttribute("src", /sl-404/);
  }

  // 2. Verify broken "Add to cart" button on the Inventory page (Bolt T-Shirt fails to add)
  const boltTShirtAddBtn = page.locator(
    '[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]',
  );
  await boltTShirtAddBtn.click();
  await expect(boltTShirtAddBtn).toBeVisible(); // Still visible instead of turning into "Remove"

  // 3. Verify clicking a product opens the wrong item on the Product Details page
  await page.getByText("Sauce Labs Backpack").click();
  await expect(
    page.locator('[data-test="inventory-item-name"]'),
  ).not.toHaveText("Sauce Labs Backpack");
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(
    "Sauce Labs Fleece Jacket",
  );
});

test("Performance Glitch User", async ({ page }) => {
  // Navigate to Sauce Demo
  await page.goto("https://www.saucedemo.com/");
  await page
    .locator("#user-name")
    .fill(loginCredentials.usernames.performanceGlitch);
  await page.locator("#password").fill(loginCredentials.password);

  // Measure login duration
  const startTime = Date.now();
  await page.locator("#login-button").click();

  // Wait for login to eventually succeed (with extended timeout for the glitch delay)
  await expect(page).toHaveURL(/.*inventory\.html/, { timeout: 15000 });
  await expect(page.locator(".inventory_list")).toBeVisible();
  const durationMs = Date.now() - startTime;

  // Assert that the login took longer than usual (SauceDemo introduces a ~5000ms delay)
  expect(durationMs).toBeGreaterThan(2000);
});

test("Visual User", async ({ page }) => {
  // Navigate and Login as Visual User
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill(loginCredentials.usernames.visual);
  await page.locator("#password").fill(loginCredentials.password);
  await page.locator("#login-button").click();
  await expect(page).toHaveURL(/.*inventory\.html/);

  // 1. Verify visual defect: First product (Sauce Labs Backpack) displays the wrong 404 dog image
  const backpackImg = page.locator(
    '[data-test="inventory-item-sauce-labs-backpack-img"]',
  );
  await expect(backpackImg).toHaveAttribute("src", /sl-404/);

  // 2. Verify layout defect: Shopping cart icon has the 'visual_failure' class shifting it out of alignment
  const shoppingCartContainer = page.locator("#shopping_cart_container");
  await expect(shoppingCartContainer).toHaveClass(/visual_failure/);

  // 3. Verify button misalignment defect: "Add to cart" button on the last item has 'btn_inventory_misaligned'
  const misalignedBtn = page.locator(
    '[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]',
  );
  await expect(misalignedBtn).toHaveClass(/btn_inventory_misaligned/);
});
