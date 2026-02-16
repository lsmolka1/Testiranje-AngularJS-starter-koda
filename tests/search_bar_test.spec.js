import { test, expect } from '@playwright/test';

test('treba raditi ispravno odnosno vratiti rezultate', async ({page}) => {

    await page.goto('https://demo.baasic.com/angular/starterkit-photo-gallery/main');

    await page.getByRole('textbox').fill('dog'); //može se koristiti bilo koji pojam za provjeru

    await page.getByRole('textbox').press('Enter');

    await expect(page.locator('h4.spc--bottom--med')).toBeVisible();

});