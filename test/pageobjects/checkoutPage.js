export default class CheckoutPage {
    get checkoutHeaderSelector() { return `//*[@resource-id="coffee.fore2.fore:id/checkout_top_bar"]`; }
    get buttonMinusSelector() { return `//*[@resource-id="coffee.fore2.fore:id/cart_delete_button"]`; }
    get buttonYaBatalkanSelector() { return `//*[@resource-id="coffee.fore2.fore:id/btn_left_confirmation"]`; }

    async waitCheckoutDisplayed() {
        await $(this.checkoutHeaderSelector).waitForDisplayed({ timeout: 10000 });
    }

    async tapMinus() {
        await $(this.buttonMinusSelector).waitForDisplayed({ timeout: 10000 });
        await $(this.buttonMinusSelector).click();
    }

    async tapYaBatalkan() {
        await $(this.buttonYaBatalkanSelector).waitForDisplayed({ timeout: 10000 });
        await $(this.buttonYaBatalkanSelector).click();
    }
}
