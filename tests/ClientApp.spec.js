import { test, expect } from '@playwright/test';

//const loginData = ['rahulshettyacademy', 'learning']
const loginData = ['testing9812212@test.com', 'Test.123321'];

test.beforeEach(async ({ page }) => {
    await page.goto('');
})

test.describe('Academy website', () => {
    test('register new user', async ({ page }) => {
        const email = 'testing982212@test.com';

        const loginButton = page.getByRole('button', { name: 'Login' });
        await page.goto('https://rahulshettyacademy.com/client');

        await expect(page.getByText('Rahul Shetty Academy')).toBeVisible();
        await page.getByText('Don\'t have an account?').click();
        await expect(page.getByRole('heading', { name: 'Register' })).toBeVisible();
        await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
        await page.getByRole('textbox', { name: 'Last Name' }).fill('Test');
        await page.getByRole('textbox', { name: 'email@example.com' }).fill(email);
        await page.getByRole('textbox', { name: 'enter your number' }).fill('3211233214');
        await page.getByRole('combobox').selectOption('2: Student');
        await page.getByRole('radio', { name: 'Male', exact: true }).check();
        await page.getByRole('textbox', { name: 'Passsword' }).fill(loginData[1]);
        await page.getByRole('textbox', { name: 'Confirm Password' }).fill(loginData[1]);
        await page.getByRole('checkbox').check();
        await page.getByRole('button', { name: 'Register' }).click();
        await expect(page.getByLabel('Registered Successfully')).toBeVisible();

        await expect(page.getByRole('heading', { name: 'Account Created Successfully' })).toBeVisible();

        await loginButton.click()

        await page.getByRole('textbox', { name: 'email@example.com' }).fill(email);
        await page.getByRole('textbox', { name: 'enter your passsword' }).fill(loginData[1]);
        await loginButton.click();
        await expect(page.getByText('Adidas Original')).toBeVisible()
    });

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

    test('Add item to cart', async ({ page }) => {
        const country = 'Brazil'
        const productName = 'iphone 13 pro';

        const loginButton = page.getByRole('button', { name: 'Login' });
        const products = page.locator('.card-body');
        const productsTitle = products.locator('b');

        const navigation = page.getByRole('navigation');
        const cartButton = navigation.getByRole('button', { name: 'Cart' });
        const ordersButton = navigation.getByRole('button', { name: 'Orders' });
        const checkoutButton = page.getByRole('button', { name: 'Checkout' });

        const shippingCountryField = page.getByRole('textbox', { name: 'Select Country' })
        const shippingCountryDropdown = page.getByRole('button', { name: country })
        const placeOrderButton = page.getByText('Place Order');

        const orderConfirmationText = page.getByRole('heading', { name: 'Thankyou for the order.' })
        const orderId = page.locator('.em-spacer-1 .ng-star-inserted');

        const yourOrdersTitle = page.getByRole('heading', { name: 'Your Orders' })
        const orderIdList = page.getByRole('rowheader');

        const orderSummaryTitle = page.locator('.email-title');
        //const orderSummaryId = page.locator('.col-text');
        
        await page.getByRole('textbox', { name: 'email@example.com' }).fill(loginData[0]);
        await page.getByRole('textbox', { name: 'enter your passsword' }).fill(loginData[1]);
        await loginButton.click();
        await expect(page.getByText(productName)).toBeVisible();
        //await page.waitForLoadState('networkidle'); //networkidle is flaky
        await productsTitle.first().waitFor({ timeout: 1000 });
        const titles = await productsTitle.allTextContents();
        console.log(titles)
        const count = await products.count();
        for (let i = 0; i < count; i++) {
            if (await products.nth(i).getByRole('heading').textContent() === productName) {
                await products.nth(i).getByRole('button', { name: 'Add To Cart' }).click();
                break;
            }
        }
        
        await cartButton.click();
        await expect(page.getByRole('heading', { name: productName })).toBeVisible();

        await expect(checkoutButton).toBeVisible();
        await checkoutButton.click();
        
        await shippingCountryField.pressSequentially(country, {delay: 150});
        await shippingCountryDropdown.click();
        await placeOrderButton.click();
        
        await expect(orderConfirmationText).toBeVisible();
        const orderIdText = (await orderId.textContent()).toString().replaceAll('|', '').trim();

        const orderSummaryId = page.getByText(orderIdText);
        
        await ordersButton.click();
        await expect(yourOrdersTitle).toBeVisible();

        const orderIdCount = await orderIdList.count();
                
        let row = '';
        for (let i = 0; i < orderIdCount; i++) {
            if (await orderIdList.nth(i).textContent() === orderIdText) {
                row = page.locator('tr', { has: page.locator(`text=${orderIdText}`) })
                break;
            }
        }
        await row.getByRole('button', {name: 'View' }).click();

        await expect(orderSummaryTitle).toBeVisible();
        await expect(orderSummaryId).toBeVisible();
    });

});