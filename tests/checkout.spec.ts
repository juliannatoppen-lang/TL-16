import { test, expect } from '@playwright/test';

const CHECKOUT_URL = 'https://' + 'shop.tl-academy.ee/checkout';

test('TL-16-4: place order button test with delivery check + validation', async ({ page }) => {
    await page.goto(CHECKOUT_URL);

    const placeOrderBtn = page.getByRole('button', { name: 'Place order' });
    await expect(placeOrderBtn).toBeDisabled();

    const emailInput = page.getByRole('textbox', { name: 'Email address' });
    const nameInput = page.getByRole('textbox', { name: 'Full name' });

    await emailInput.fill('invalid-email');
    await nameInput.fill('Julianna Toppen');
    await expect(page.getByText('Enter a valid email address')).toBeVisible();
    await expect(placeOrderBtn).toBeDisabled();

    await emailInput.fill('julianna@test.ee');
    await page.getByText('Home delivery').click();
    await expect(page.getByText('€82.99')).not.toBeVisible();

    await page.getByText('PayPal').click();
    await expect(placeOrderBtn).toBeEnabled();
    await placeOrderBtn.click();
});
