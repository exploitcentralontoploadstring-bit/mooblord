const { test, expect } = require('@playwright/test');
const path = require('path');

test.describe('AI Horizons 2026 Promo Site', () => {
  test.beforeEach(async ({ page }) => {
    // Load the local index.html file
    const filePath = 'file://' + path.resolve('index.html');
    await page.goto(filePath);
  });

  test('should have the correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/AI Horizons 2026/);
  });

  test('should display the main sections', async ({ page }) => {
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('#home')).toBeVisible();
    await expect(page.locator('#about')).toBeVisible();
    await expect(page.locator('#speakers')).toBeVisible();
    await expect(page.locator('#schedule')).toBeVisible();
    await expect(page.locator('#register')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
  });

  test('should have a functional countdown timer', async ({ page }) => {
    const days = await page.locator('#days').innerText();
    expect(parseInt(days)).toBeGreaterThanOrEqual(0);
  });

  test('should switch schedule tabs', async ({ page }) => {
    const day2Btn = page.locator('button[data-day="day2"]');
    await day2Btn.click();

    await expect(page.locator('#day2')).not.toHaveClass(/hidden/);
    await expect(page.locator('#day1')).toHaveClass(/hidden/);
  });

  test('should validate the registration form', async ({ page }) => {
    await page.fill('#name', 'Test User');
    await page.fill('#email', 'invalid-email');
    await page.click('button[type="submit"]');

    const message = page.locator('#form-message');
    await expect(message).toHaveText(/Please enter a valid name and email address/);
    await expect(message).toHaveClass(/error/);

    await page.fill('#email', 'test@example.com');
    await page.click('button[type="submit"]');

    await expect(message).toHaveText(/Registration successful/);
    await expect(message).toHaveClass(/success/);
  });

  test('should be responsive (mobile menu visibility)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    const mobileMenu = page.locator('#mobile-menu');
    await expect(mobileMenu).toBeVisible();

    const navLinks = page.locator('.nav-links');
    await expect(navLinks).not.toBeVisible();

    await mobileMenu.click();
    await expect(navLinks).toBeVisible();
  });
});
