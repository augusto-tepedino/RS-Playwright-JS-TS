import { test, expect } from '@playwright/test';

//const loginData = ['rahulshettyacademy', 'learning']
const loginData = ['testing9812212@test.com', 'Test.123321'];

test.beforeEach(async ({ page }) => {
    await page.goto('');
})

test('Playwright special Locators - Checkbox', async ({ page }) => {

    const iceCreamLabel = page.getByLabel('Check me out if you Love IceCreams!');
    const iceCreamCheckbox = page.getByRole('checkbox', { name: 'Check me out if you Love' });
    await iceCreamLabel.click(); //works when the label made smart so when you click it affects the checkbox
    await expect(iceCreamCheckbox).toBeChecked();

});

test('Playwright special Locators - Radiobutton', async ({ page }) => {

    const employedLabel = page.getByLabel('Employed');
    const employedRadio = page.getByRole('radio', { name: 'Employed' });
    await employedLabel.click(); //works when the label made smart so when you click it affects the checkbox
    await expect(employedRadio).toBeChecked();

});

test('Playwright special Locators - Dropdown', async ({ page }) => {

    const gender = 'Female';
    const genderDropdown = page.getByLabel('Gender');
    await genderDropdown.selectOption(gender);
    await expect(genderDropdown).toHaveValue(gender);

});

test('Playwright special Locators - Placeholder', async ({ page }) => {

    const password = 'Test.123321';
    const product = 'Nokia Edge';
    
    const passwordField = page.getByPlaceholder('Password');
    const submitButton = page.getByRole('button', {name: 'Submit'});
    //const successLabel = page.getByText('Success! The Form has been');
    const successLabel = page.getByText('Success! The Form has been');
    const navigationBar = page.getByRole('navigation');
    const shopButton = navigationBar.getByRole('link', { name: 'Shop' })
    const shopHeader = page.getByRole('heading', {name: 'Shop Name'});
    const itemCards = page.locator('app-card');

    await passwordField.fill(password);
    await expect(passwordField).toHaveValue(password);
    await submitButton.click();
    await expect(successLabel).toBeVisible();

    await shopButton.click();
    await expect(shopHeader).toBeVisible();

    await itemCards.filter({ hasText: product }).getByRole('button').click();
    
});
