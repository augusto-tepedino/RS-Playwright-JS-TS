import { test, expect } from '@playwright/test';

const loginData = ['testing9812212@test.com', 'Test.123321'];

test.beforeEach(async ({ page }) => {
    await page.goto('');
})

test('Calendar Validations - My version', async ({ page }) => {

    const monthNumber = ['6', 'June'];
    const date = '15';
    const year = '2027';
    const expectedDate = `${year}-${monthNumber[0].padStart(2, 0)}-${date.padStart(2, 0)}`;
    const calendarInputField = page.locator('.react-date-picker__inputGroup');
    const calendarNavigationLabel = page.locator('.react-calendar__navigation__label');
    const monthButton = page.getByRole('button', { name: year })
    const dayButton = page.getByRole('button', { name: monthNumber[1] })
    const yearButton = page.getByRole('button', { name: `${monthNumber[1]} ${date}` })

    await page.goto('http://rahulshettyacademy.com/seleniumPractise/#/offers/');

    await calendarInputField.click();
    await calendarNavigationLabel.click();
    await calendarNavigationLabel.click();
    await monthButton.click();
    await dayButton.click();
    await yearButton.click();


    const calendarDate = calendarInputField.locator('input').first();
    await expect(calendarDate).toHaveValue(expectedDate);

});