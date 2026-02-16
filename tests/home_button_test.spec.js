import { test, expect } from '@playwright/test';

test('treba preusmjeriti s Login forme na početnu stranicu', async ({page}) => {

    await page.goto('https://demo.baasic.com/angular/starterkit-photo-gallery/main');

    await page.hover('svg.menu__brand');

    await page.locator('a.menu__title').click();

    await page.locator('span.nav__link', { hasText: 'Login' }).click();

    await page.hover('svg.menu__brand');

    await page.locator('svg.menu__brand').click();

    await expect(page.getByText('We are celebrating the vastness of life.')).toBeVisible();
    
});

test('treba preusmjeriti s Register forme na početnu stranicu', async ({page}) => {

    await page.goto('https://demo.baasic.com/angular/starterkit-photo-gallery/main');

    await page.hover('svg.menu__brand');

    await page.locator('a.menu__title').click();

    await page.locator('span.nav__link', { hasText: 'Register' }).click();

    await page.hover('svg.menu__brand');

    await page.locator('svg.menu__brand').click();

    await expect(page.getByText('We are celebrating the vastness of life.')).toBeVisible();
    
});

