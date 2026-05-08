import { test, expect } from '@playwright/test';
import {LoginPage} from '../pages/login'
import {Logout } from '../pages/logout';

test('Login', async ({ page }) => {

    const login=new LoginPage(page)
    const logout =new Logout(page)
    await login.GotoURL();
    await login.Login('standard_user','secret_sauce');
    //await page.pause()
    await logout.Logout()

});
