import { test, expect } from '@playwright/test';

test('treba otvoriti Login formu', async ({page}) => {

    await page.goto('https://demo.baasic.com/angular/starterkit-photo-gallery/main');
    
    await page.hover('svg.menu__brand');
    
    await page.locator('a.menu__title').click();

    await page.locator('span.nav__link', { hasText: 'Login' }).click();

    const loginForm = page.locator('form');
    await loginForm.waitFor({ state: 'visible', timeout: 10000 });
    await expect(loginForm).toBeVisible();

});

test('treba otvoriti Register formu', async ({page}) => {

    await page.goto('https://demo.baasic.com/angular/starterkit-photo-gallery/main');

    await page.hover('svg.menu__brand');

    await page.locator('a.menu__title').click();

    await page.locator('span.nav__link', { hasText: 'Register' }).click();
    
    await expect(page.locator('h2.spc--bottom--lrg')).toHaveText('Register');

    const registerForm = page.locator('form');
    await registerForm.waitFor({ state: 'visible', timeout: 10000 });
    await expect(registerForm).toBeVisible();
    
});