export default class LoginPage {

    get buttonMasuk() { return $('id=coffee.fore2.fore:id/login_button'); }
    get inputPhoneNumber() { return $('id=coffee.fore2.fore:id/input_text_input'); }
    get buttonLanjutkan() { return $('id=coffee.fore2.fore:id/next_button_text'); }
    get inputPin() { return $('id=coffee.fore2.fore:id/pin_edit_text'); }

    async tapButtonMasuk() {
        await this.buttonMasuk.waitForDisplayed();
        await this.buttonMasuk.click();
    }

    async inputPhone(phoneNumber) {
        await this.inputPhoneNumber.waitForDisplayed();
        await this.inputPhoneNumber.setValue(phoneNumber);
    }

    async tapButtonLanjutkan() {
        await this.buttonLanjutkan.waitForDisplayed();
        await this.buttonLanjutkan.click();
    }

    async inputPinCode(pin) {
        await this.inputPin.waitForDisplayed();
        await this.inputPin.setValue(pin);
    }

}