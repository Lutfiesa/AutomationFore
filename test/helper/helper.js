class Helper {
  async scrollUntilVisible(selector, maxScroll = 10) {
    for (let i = 0; i < maxScroll; i++) {
      const el = await $(selector);
      if (await el.isDisplayed()) return el;
      console.log(`Scrolling attempt ${i + 1}...`);
      await browser.performActions([{
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: 500, y: 1500 },
          { type: 'pointerDown', button: 0 },
          { type: 'pointerMove', duration: 700, x: 500, y: 500 },
          { type: 'pointerUp', button: 0 }
        ]
      }]);
      await browser.releaseActions();
      await browser.pause(300);
    }
    throw new Error(`Element not found after scroll: ${selector}`);
  }
}

export default new Helper();
