import helper from '../helper/helper.js';

export default class DeliveryPage {

  menuByName(menuName) {return `//android.widget.TextView[@text="${menuName}"]`}
  get menuListHeader() {return $('//android.widget.TextView[@text="Delivery"]');}
  get buttonTambah() {return $('id=coffee.fore2.fore:id/btn_button_pay');}
  get buttonCekKeranjang() {return $('id=coffee.fore2.fore:id/primary_button'); }
  get buttonBack() {return $('//android.widget.FrameLayout[@resource-id="coffee.fore2.fore:id/nav_host_fragment"]/androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View/android.view.View[3]');}

  async waitMenuListDisplayed() {
    await this.menuListHeader.waitForDisplayed({ timeout: 10000 });
  }

  async selectMenu(menuName) {
    const menu = await helper.scrollUntilVisible(this.menuByName(menuName));
    await menu.click();
  }

  async tapTambah() {
    //await this.buttonTambah.waitForDisplayed({ timeout: 10000 });
    await this.buttonTambah.click();
  }

  async tapCekKeranjang() {
   await this.buttonCekKeranjang.waitForDisplayed({ timeout: 10000 });
    await this.buttonCekKeranjang.click();
  }

  async tapBack() {
    await driver.pause(2000);
    await driver.pressKeyCode(4);
    await this.buttonBack.click();
  }

}
