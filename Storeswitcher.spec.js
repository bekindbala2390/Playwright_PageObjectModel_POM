import{test,expect}from'@playwright/test';
import {Homepage} from '../../Pages/Homepage'
import { StoreSwitcher } from '../../Pages/Storeswitcher';


test('Switch store to Oman', async ({ page }) => {
  const storeSwitcher = new StoreSwitcher(page);

  await page.goto('https://2xlhome.com/ae-en/');
  await storeSwitcher.openStoreSwitcher();
  await storeSwitcher.selectOman();
  await expect(page).toHaveURL('https://2xlhome.com/om-en/');
  await storeSwitcher.openStoreSwitcher();
  await storeSwitcher.selectArabic();
  await expect(page).toHaveURL('https://2xlhome.com/om-ar/');
  await storeSwitcher.openStoreSwitcher();
  await storeSwitcher.selectUAE();
  await expect(page).toHaveURL('https://2xlhome.com/ae-ar/');
  await storeSwitcher.openStoreSwitcher();
  await storeSwitcher.selectEnglish();
  await expect(page).toHaveURL('https://2xlhome.com/ae-en/');
});

