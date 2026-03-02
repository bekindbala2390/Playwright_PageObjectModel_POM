import { test, expect } from '@playwright/test';
import { Homepage } from '../../Pages/Homepage';
import { Signup } from '../../Pages/Signup';

test('2XL Signup Scenario', async ({ page }) => {
  const homepage = new Homepage(page);
  const signup = new Signup(page);

  await homepage.GoToURL();
  await homepage.ClickSigninIcon();

  await signup.fillSignupForm({
    firstName: 'Balaji',
    lastName: 'Codilar',
    email: 'balaji.k+3537@codilar.com',
    password: 'Test@123',
    mobile: '9876543210'
  });

  await signup.enableNewsletterSubscription();
  await signup.clickCreateAccountButton();
});