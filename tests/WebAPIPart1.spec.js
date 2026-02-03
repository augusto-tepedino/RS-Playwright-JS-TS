import { test, expect, request } from '@playwright/test';

//const loginData = ['rahulshettyacademy', 'learning']
const loginData = ['testing9812212@test.com', 'Test.123321'];
const loginPayload = {userEmail: loginData[0], loginData: loginData[1]}

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data: loginPayload
        }
    );

    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJSON = await loginResponse.json();
    const token = loginResponseJSON.token();

});

test.beforeEach(async ({ page }) => {
    await page.goto('');
})

    test('login', async ({ page }) => {
        const productName = 'Iphone 13 Pro';
        const loginButton = page.getByRole('button', { name: 'Login' });
        const products = page.locator('.card-body');
        const productsTitle = products.locator('b');

        await page.getByRole('textbox', { name: 'email@example.com' }).fill(loginData[0]);
        await page.getByRole('textbox', { name: 'enter your passsword' }).fill(loginData[1]);
        await loginButton.click();
        await expect(page.getByText(productName)).toBeVisible();
        //await page.waitForLoadState('networkidle'); //networkidle is flaky
        await productsTitle.first().waitFor({ timeout: 1000 });
        const titles = await productsTitle.allTextContents();
        console.log(titles)
    });
