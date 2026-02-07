import helper from '../helper/helper.js';

export default class HomePage {

  homepageGreeting() { return $(`//android.widget.TextView[contains(@text,"Pesan Sekarang?")]`); }
  get pickupButton() { return $('id=coffee.fore2.fore:id/imagePickUp'); }
  get deliveryButton() { return $('id=coffee.fore2.fore:id/imageDelivery'); }
  get buttonAccount() { return $('id=coffee.fore2.fore:id/accountFragment'); }
  get buttonLogout() { return $('id=coffee.fore2.fore:id/logout_button'); }

  async waitHomePageDisplayed() {
    await this.homepageGreeting().waitForDisplayed({ timeout: 10000 });
  }

  async tapPickup() {
    await this.pickupButton.click();
  }

  async tapDelivery() {
    await this.deliveryButton.click();
  }

  async userLogout() {
    await this.buttonAccount.waitForDisplayed({ timeout: 10000 });
    await this.buttonAccount.click();
    const logout = await helper.scrollUntilVisible('id=coffee.fore2.fore:id/logout_button');
    await logout.click();
  }

}