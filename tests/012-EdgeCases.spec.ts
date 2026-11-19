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
});
