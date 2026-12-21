import { test, expect } from '@playwright/test';

const ORDER_URL = 'https://basic-ui.tl-academy.ee/';

test('TL-16-1: create order button test', async ({ page }) => {
    await page.goto(ORDER_URL);
    await page.getByRole('textbox', { name: 'Имя' }).fill('Иван');
    await page.getByRole('textbox', { name: 'Фамилия' }).fill('Иванов');
    await page.getByRole('textbox', { name: 'Email' }).fill('ivan@test.ee');
    await page.getByRole('textbox', { name: 'Адрес заказа' }).fill('Tallinn, Narva mnt 1');

    const createBtn = page.getByRole('button', { name: 'Создать заказ' });
    await expect(createBtn).toBeEnabled();
    await createBtn.click();
    await expect(page.getByText(/Заказ #\d+ создан для Иван Иванов/)).toBeVisible();
});

test('TL-16-2: change language', async ({ page }) => {
    await page.goto(ORDER_URL);
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading).toHaveText('Создать заказ');

    await page.getByRole('link', { name: 'EN' }).click();
    await expect(heading).not.toHaveText('Создать заказ');

    await page.getByRole('link', { name: 'ET' }).click();
    await expect(heading).toBeVisible();

    await page.getByRole('link', { name: 'RU' }).click();
    await expect(heading).toHaveText('Создать заказ');
});

test('TL-16-3: incorrect email blocks create button and shows error', async ({ page }) => {
    await page.goto(ORDER_URL);
    await page.getByRole('textbox', { name: 'Имя' }).fill('Иван');
    await page.getByRole('textbox', { name: 'Фамилия' }).fill('Иванов');
    await page.getByRole('textbox', { name: 'Email' }).fill('invalid-email');
    await page.getByRole('textbox', { name: 'Адрес заказа' }).fill('Tallinn');

    await expect(page.getByRole('button', { name: 'Создать заказ' })).toBeDisabled();
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveAttribute('aria-invalid', 'true');
});
