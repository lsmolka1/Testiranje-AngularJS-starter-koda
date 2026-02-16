import { test, expect } from '@playwright/test';
require('dotenv').config()


test('treba uspješno prijaviti korisnika na korisnički račun', async ({page}) => {

    await page.goto('https://demo.baasic.com/angular/starterkit-photo-gallery/main');

    await page.hover('svg.menu__brand');

    const menuTitle = page.locator('a.menu__title');
    await menuTitle.waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('a.menu__title').click();

    await page.locator('span.nav__link', { hasText: 'Login' }).click();

    await page.locator("[name='username']").fill(process.env.EMAIL)
    await page.locator("[name='password']").fill(process.env.PASSWORD)

    await page.locator('button.btn.btn--primary.btn--med', { hasText: 'Login' }).click();
    
    await expect(page.getByText('Create album')).toBeVisible();
    
});

test('treba javiti grešku zbog unošenja netočnih podataka', async ({page}) => {

    await page.goto('https://demo.baasic.com/angular/starterkit-photo-gallery/main');

    await page.hover('svg.menu__brand');

    const menuTitle = page.locator('a.menu__title');
    await menuTitle.waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('a.menu__title').click();

    await page.locator('span.nav__link', { hasText: 'Login' }).click();

    await page.locator("[name='username']").fill('kriviusername')

    await page.locator("[name='password']").fill('krivalozinka123')

    await page.locator('button.btn.btn--primary.btn--med', { hasText: 'Login' }).click();

    await expect(page.getByText('Invalid email, username or password')).toBeVisible();

});

