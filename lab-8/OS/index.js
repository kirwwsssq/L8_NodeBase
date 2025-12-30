const os = require('os');
require('dotenv').config();
function showOSInfo() {
  console.log('Платформа:', os.platform());
  console.log('Свободная память (MB):', Math.round(os.freemem() / 1024 / 1024));
  console.log('Главная директория:', os.homedir());
  console.log('Имя компьютера:', os.hostname());
  console.log('Сетевые интерфейсы:', os.networkInterfaces());
}
function checkMemory() {
  const freeMemoryGB = os.freemem() / 1024 / 1024 / 1024;
  if (freeMemoryGB > 4) {
    console.log(`Свободная память OK: ${freeMemoryGB.toFixed(2)} GB`);
  } else {
    console.log(`Свободной памяти мало: ${freeMemoryGB.toFixed(2)} GB`);
  }
}
function showOSInfoIfAllowed() {
  const mode = process.env.MODE;
  if (mode === 'admin') {
    showOSInfo();
  } else {
    console.log('Доступ запрещён. Требуется режим admin.');
  }
}
checkMemory();
showOSInfoIfAllowed();