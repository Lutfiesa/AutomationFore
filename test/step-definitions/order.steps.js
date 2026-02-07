import { Given, When, Then } from '@wdio/cucumber-framework';
import PickUpPage from '../pageobjects/pickupPage.js';  
import HomePage from '../pageobjects/homePage.js';
import CheckoutPage from '../pageobjects/checkoutPage.js';
import DeliveryPage from '../pageobjects/deliveryPage.js';
    
const pickupPage = new PickUpPage();
const homePage = new HomePage();    
const checkoutPage = new CheckoutPage();
const deliveryPage = new DeliveryPage();

Given('User on homepage', async () => {
    await homePage.waitHomePageDisplayed();
});

When('User tap button Delivery', async () => {
    await homePage.tapDelivery();
});

Then('User goto menu list Delivery', async () => {
    await deliveryPage.waitMenuListDisplayed();
});

When('User tap button Pick Up', async () => {
    await homePage.tapPickup();
});

Then('User goto menu list Pick Up', async () => {
    await pickupPage.waitMenuListDisplayed();
});

Given('User select menu {string}', async (menuName) => {
    await pickupPage.selectMenu(menuName);
});

Given('User tap button Tambah', async () => {
    await pickupPage.tapTambah();
});

When('User tap button Cek Keranjang', async () => {
    await pickupPage.tapCekKeranjang();
});

Then('User goto checkout page', async () => {
    await checkoutPage.waitCheckoutDisplayed();
});

Given('User tap button Minus', async () => {
    await checkoutPage.tapMinus();
}); 

When('User tap button Ya, Batalkan', async () => {
    await checkoutPage.tapYaBatalkan();
});

Given('User back to homepage', async () => {
    await pickupPage.tapBack();
});

Given('User Logout', async () => {
    await homePage.userLogout();
});


