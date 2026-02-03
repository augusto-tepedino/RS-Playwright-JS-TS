import { test, expect } from '@playwright/test';

//const loginData = ['rahulshettyacademy', 'learning']
const loginData = ['testing9812212@test.com', 'Test.123321'];

test.beforeEach(async ({ page }) => {
    await page.goto('');
})

test.describe('Training website', () => {

    test('First Playwright Test - Browser', async ({ browser }) => {
        const context = await browser.newContext();
        const page = await context.newPage();

    });

    test('First Playwright Test - Page', async ({ page }) => {

        const expectedTitle = 'LoginPage Practise | Rahul Shetty Academy';

        const title = await page.title();
        await expect(page).toHaveURL(baseURL);
        await expect(page).toHaveTitle(expectedTitle);
        expect(title).toEqual(expectedTitle);

    });

    test('Valid Login test', async ({ page }) => {
        const expectedShopName = 'Shop Name';

        const usernameField = page.getByRole('textbox', { name: 'Username' });
        const passwordField = page.getByRole('textbox', { name: 'Password' });
        const checkboxField = page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' });
        const signInButton = page.getByRole('button', { name: 'Sign In' });
        const shopName = page.getByRole('heading', { name: 'Shop Name' });

        await usernameField.fill(loginData[0]);
        await passwordField.fill(loginData[1]);
        await checkboxField.check();
        await signInButton.click();

        await expect(shopName).toBeVisible();
        await expect(shopName).toContainText(expectedShopName);

    });

    test('Invalid Login test - Empty Username', async ({ page }) => {
        const passwordField = page.getByRole('textbox', { name: 'Password' });
        const checkboxField = page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' });
        const signInButton = page.getByRole('button', { name: 'Sign In' });
        const alertMessage = page.locator('[style*="block"]');

        await passwordField.fill(loginData[1]);
        await checkboxField.check();
        await signInButton.click();

        expect(alertMessage).toContainText('Empty username/password.');
    });

    test('Invalid Login test - Empty Password', async ({ page }) => {
        await page.goto(baseURL);
        const usernameField = page.getByRole('textbox', { name: 'Username' })
        const checkboxField = page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' });
        const signInButton = page.getByRole('button', { name: 'Sign In' });
        const alertMessage = page.locator('[style*="block"]');

        await usernameField.fill(loginData[0]);
        await checkboxField.check();
        await signInButton.click();

        expect(alertMessage).toContainText('Empty username/password.');
    });

    test('Invalid Login test - No Login Data', async ({ page }) => {
        await page.goto(baseURL);
        const checkboxField = page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' });
        const signInButton = page.getByRole('button', { name: 'Sign In' });
        const alertMessage = page.locator('[style*="block"]');

        await checkboxField.check();
        await signInButton.click();

        expect(alertMessage).toContainText('Empty username/password.');
    });

    test.skip('Invalid Login test - Missing Checkbox', async ({ page }) => { //skipping because nothing happens
        await page.goto(baseURL);
        const usernameField = page.getByRole('textbox', { name: 'Username' });
        const passwordField = page.getByRole('textbox', { name: 'Password' });
        const signInButton = page.getByRole('button', { name: 'Sign In' });

        await usernameField.fill(loginData[0]);
        await passwordField.fill(loginData[1]);
        await signInButton.click();

        expect(alertMessage).toContainText('Some text');
    });

    test('Get name of all items shown', async ({ page }) => { //skipping because nothing happens
        const usernameField = page.getByRole('textbox', { name: 'Username' });
        const passwordField = page.getByRole('textbox', { name: 'Password' });
        const checkboxField = page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' });
        const signInButton = page.getByRole('button', { name: 'Sign In' });
        const shopName = page.getByRole('heading', { name: 'Shop Name' });
        const cardTitles = page.locator('.card-body a');

        await usernameField.fill(loginData[0]);
        await passwordField.fill(loginData[1]);
        await checkboxField.check();
        await signInButton.click();

        await expect(shopName).toBeVisible();
        const allTitles = await cardTitles.allTextContents();
        console.log(allTitles);
    });

    test('Handling radioButton - Validate admin is checked', async ({ page }) => {

        const usernameField = page.getByRole('textbox', { name: 'Username' });
        const passwordField = page.getByRole('textbox', { name: 'Password' });
        const adminRadio = page.locator('label').filter({ hasText: 'Admin' }).getByRole('radio');
        const checkboxField = page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' });
        const signInButton = page.getByRole('button', { name: 'Sign In' });

        await usernameField.fill(loginData[0]);
        await passwordField.fill(loginData[1]);

        await expect(adminRadio).toBeChecked();
        await checkboxField.check();
        //await signInButton.click();
    });

    test('Handling radioButton - Select User and validate Popup', async ({ page }) => {

        const usernameField = page.getByRole('textbox', { name: 'Username' });
        const passwordField = page.getByRole('textbox', { name: 'Password' });
        const userRadio = page.getByRole('radio', { name: 'user' });
        const okayButton = page.getByRole('button', { name: 'Okay' });
        const checkboxField = page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' });
        const signInButton = page.getByRole('button', { name: 'Sign In' });

        await usernameField.fill(loginData[0]);
        await passwordField.fill(loginData[1]);

        await userRadio.click();
        await expect(page.getByText('You will be limited to only')).toBeVisible();
        await okayButton.click();
        await expect(userRadio).toBeChecked();
        await checkboxField.check();
        //await signInButton.click();
    });

    test('Handling radioButton - Select User and go back to admin', async ({ page }) => {

        const usernameField = page.getByRole('textbox', { name: 'Username' });
        const passwordField = page.getByRole('textbox', { name: 'Password' });
        const userRadio = page.getByRole('radio', { name: 'user' });
        const adminRadio = page.locator('label').filter({ hasText: 'Admin' }).getByRole('radio');
        const okayButton = page.getByRole('button', { name: 'Okay' });
        const checkboxField = page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' });
        const signInButton = page.getByRole('button', { name: 'Sign In' });

        await usernameField.fill(loginData[0]);
        await passwordField.fill(loginData[1]);

        await userRadio.click();
        await expect(page.getByText('You will be limited to only')).toBeVisible();
        await okayButton.click();
        await expect(adminRadio).not.toBeChecked();
        await expect(userRadio).toBeChecked();
        await adminRadio.click();
        await expect(userRadio).not.toBeChecked();
        await expect(adminRadio).toBeChecked();
        await expect(checkboxField).not.toBeChecked();
        await checkboxField.check();
        await expect(checkboxField).toBeChecked();
        await checkboxField.uncheck();
        await expect(checkboxField).not.toBeChecked();
        //await signInButton.click();
    });

    test('Handling combobox - Select option', async ({ page }) => {

        const usernameField = page.getByRole('textbox', { name: 'Username' });
        const passwordField = page.getByRole('textbox', { name: 'Password' });
        const checkboxField = page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' });
        const signInButton = page.getByRole('button', { name: 'Sign In' });
        const comboBox = page.getByRole('combobox');

        await usernameField.fill(loginData[0]);
        await passwordField.fill(loginData[1]);

        await comboBox.selectOption('teach');
        await expect(comboBox).toHaveValue('teach');

        await checkboxField.check();
        //await signInButton.click();
    });

    test('Handling animation - check if field is blinking', async ({ page }) => {
        const documentLink = page.getByRole('link', { name: 'Free Access to InterviewQues' });

        await expect(documentLink).toHaveClass('blinkingText');

    });

    test('Handling new pages', async ({ browser }) => {
        const p2Title = 'RS Academy';
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('');
        const documentLink = page.getByRole('link', { name: 'Free Access to InterviewQues' });

        const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                documentLink.click()
            ]);

        const text = await newPage.locator('.red').textContent()
        console.log(text);

        await expect(newPage).toHaveTitle(p2Title);
    });


});