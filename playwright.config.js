// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  
  timeout: 40 * 1000,
  expect: {
    timeout: 5000
  },
  reporter: 'html',
  use: {
    
    baseURL: 'https://rahulshettyacademy.com/client', //Base
    //baseURL: 'https://rahulshettyacademy.com/loginpagePractise/', //login
    //baseURL: 'https://rahulshettyacademy.com/angularpractice', //llc
    //baseURL: 'http://rahulshettyacademy.com/seleniumPractise/#/offers/', //calendar
    //baseURL: 'https://rahulshettyacademy.com/AutomationPractice', //moreValidations
    browserName: 'chromium',
    trace: 'retain-on-failure',
    headless: true,
  },

});

