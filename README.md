# Proyek Otomasi Fore Coffee

Proyek ini berisi script otomatisasi untuk aplikasi Android Fore Coffee menggunakan WebdriverIO dan Appium.

## 📋 Syarat Utama

Pastikan komputer kamu sudah terinstall:

1.  **Node.js** (v18 ke atas)
2.  **Java JDK** (v8 atau v11+)
3.  **Android SDK**
4.  **Appium Server**

## 🚀 Cara Install

1.  Download atau clone folder ini.
2.  Buka terminal/CMD di folder proyek.
3.  Jalankan perintah ini untuk install semua library:

```bash
npm install
```

## 📱 Mengatur HP / Emulator

Cek file `wdio.conf.js` dan sesuaikan bagian `capabilities` dengan HP kamu:

```javascript
capabilities: [{
    platformName: 'Android',
    'appium:deviceName': 'NAMA_HP_KAMU', // Contoh: 'RRCW308CR2Z' atau 'emulator-5554'
    'appium:platformVersion': '16.0',    // Versi Android HP kamu
    'appium:appPackage': 'coffee.fore2.fore',
    'appium:appActivity': 'coffee.fore2.fore.MainActivity',
    'appium:automationName': 'UiAutomator2',
    'appium:noReset': true
}]
```

## ▶️ Cara Menjalankan Test

Ketik perintah ini di terminal:

```bash
npm test
```
