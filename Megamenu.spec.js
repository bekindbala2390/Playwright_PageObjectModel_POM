import { test, expect } from '@playwright/test';
import { Homepage } from '../../Pages/Homepage';
import { MegaMenu } from '../../Pages/Megamenu';

test('2XL Mega menu navigation', async ({ page }) => {
  const homepage = new Homepage(page);
  const megaMenu = new MegaMenu(page);

  await homepage.GoToURL('https://2xlhome.com/ae-en/');

  // Hover on Furniture
  await megaMenu.hoverOnFurniture();

  // Verify mega menu is visible
  await expect(megaMenu.megaMenuContainer).toBeVisible();

  // Click sub-category
  await megaMenu.clickSofaAndSeating();

  // Correct URL assertion
  await expect(page).toHaveURL(/\/ae-en\/furniture/);
});