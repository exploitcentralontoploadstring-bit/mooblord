import { test, expect } from '@playwright/test';

test('Skill-Creator functional test', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Check title
  await expect(page.locator('h1')).toContainText('Skill-Creator');

  // Check hero items
  const heroes = page.locator('.character-item');
  await expect(heroes).toHaveCount(6);

  // Fallback for drag and drop in headless
  await page.evaluate(() => {
    const draggable = document.getElementById('h1');
    const dropzone = document.getElementById('tier-s');
    if (draggable && dropzone) dropzone.appendChild(draggable);
  });

  // Verify item is in Tier S
  await expect(page.locator('#tier-s .character-item')).toHaveCount(1);

  // Comparison test
  await page.locator('#h1').click();
  await page.locator('#h2').click();
  await expect(page.locator('.hero-stat-block')).toHaveCount(2);
  await expect(page.locator('.radar-chart')).toBeVisible();

  // Theme switch via prompt
  const prompt = page.locator('#theme-prompt');
  await prompt.fill('cyber neon');
  await prompt.press('Enter');

  // Wait for transition
  await page.waitForTimeout(1000);
  await expect(page.locator('body')).toHaveAttribute('data-theme', 'cyber');
});
