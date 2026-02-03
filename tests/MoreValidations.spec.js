import { test, expect } from '@playwright/test';

const loginData = ['testing9812212@test.com', 'Test.123321'];
const google = 'https://www.google.com';
const baseUrl = 'https://rahulshettyacademy.com/AutomationPractice/';
test.beforeEach(async ({ page }) => {
    await page.goto('');
})

test.describe('More Validations', () => {

    test('Popup Validations - go back', async ({ page }) => {

        await page.goto(google);
        await page.goBack();
        await expect(page).toHaveURL(baseUrl);

    });

    test('Popup Validations - go forward', async ({ page }) => {

        await page.goto(google);
        await page.goBack();
        await expect(page).toHaveURL(baseUrl);
        await page.goForward();
        await expect(page).toHaveURL(google);
    });

    test('Popup Validations - Visibility ON', async ({ page }) => {
        const targetElement = page.getByRole('textbox', { name: 'Hide/Show Example' });
        await expect(targetElement).toBeVisible();

    })

    test('Popup Validations - Visibility OFF', async ({ page }) => {
        const targetElement = page.getByRole('textbox', { name: 'Hide/Show Example' });
        const targetElementHideButton = page.getByRole('button', { name: 'Hide' });

        await targetElementHideButton.click();
        await expect(targetElement).toBeHidden();
    })

    test('Popup Validations - Visibility OFF and ON', async ({ page }) => {
        const targetElement = page.getByRole('textbox', { name: 'Hide/Show Example' });
        const targetElementHideButton = page.getByRole('button', { name: 'Hide' });
        const targetElementShowButton = page.getByRole('button', { name: 'Show' });

        await targetElementHideButton.click();
        await expect(targetElement).toBeHidden();

        await targetElementShowButton.click();
        await expect(targetElement).toBeVisible();
    })

    test('Validation - Popup', async ({ page }) => {
        const alertConfirmButton = page.getByRole('button', { name: 'Confirm' });

        page.on('dialog', dialog => dialog.accept());
        await alertConfirmButton.click();

    })

    test('Validation - Change Frame', async ({ page }) => {
        const framepage = page.frameLocator('#courses-iframe');
        await framepage.locator('li a[href*="lifetime-access"]:visible').click();
        const textCheck = await framepage.locator('.text h2').textContent();
        expect(textCheck.split(' ')[0]).toContain('Join');

    });


    test('Validation - Hover', async ({ page }) => {
        const hoverButton = page.getByRole('button', { name: 'Mouse Hover' });

        await hoverButton.hover();

    });


    test('Screenshot & Visual Validation', async ({ page }) => {
        const targetElement = page.getByRole('textbox', { name: 'Hide/Show Example' });
        const targetElementHideButton = page.getByRole('button', { name: 'Hide' });

        await expect(targetElement).toBeVisible();
        await targetElement.screenshot({ path: './evidence/screenshotlocator.png' });
        await targetElementHideButton.click();
        await page.screenshot({ path: './evidence/screenshot.png' }); //screenshot of entire page
        await expect(targetElement).toBeHidden();
    });

    test('Screenshot & Visual ValidationVisual Validation', async ({ page }) => {
        await page.goto('https://google.com');
        expect(await page.screenshot()).toMatchSnapshot('landing.png');
    });

    test('Change Frame', async ({ page }) => {
        const framepage = page.frameLocator('#courses-iframe');
        const allAccessPlanLink = framepage.getByRole('link', { name: 'NEW All Access plan' })
        const textCheck = framepage.getByRole('heading', { name: 'Happy Subscibers!' })
        
        await allAccessPlanLink.click();
        await expect(textCheck).toContainText('Join');
    });

});