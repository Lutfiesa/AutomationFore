import { Given, When, Then } from '@wdio/cucumber-framework';
import LoginPage from '../pageobjects/loginPage.js';
import HomePage from '../pageobjects/homePage.js';

const loginPage = new LoginPage();
const homePage = new HomePage();

Given('User open fore apps', async () => {
    console.log('App is opening...');
});

Given('User tap button Masuk', async () => {
    await loginPage.tapButtonMasuk();
});

Given('User input phone number', async () => {
    await loginPage.inputPhone('81212882818'); 
});

Given('User tap button Lanjutkan', async () => {
    await loginPage.tapButtonLanjutkan();
});

When('User input pin', async () => {
    await loginPage.inputPinCode('020497'); 
});

Then('User goto homepage', async () => {
    await homePage.waitHomePageDisplayed();
});