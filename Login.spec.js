import { test, expect } from '@playwright/test';
import { Homepage } from '../../Pages/Homepage'
import { Login } from '../../Pages/Login'
import { Signup } from '../../Pages/Signup'

test('2XL Login Scenario', async ({ page }) => {
    const homepage = new Homepage(page);
    const login = new Login(page);
    await homepage.GoToURL();
    await homepage.ClickSigninIcon();
    await login.Login();
    await login.enableRememberMe();
    await login.Loginbutton();

})
