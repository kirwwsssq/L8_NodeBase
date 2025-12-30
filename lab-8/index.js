require('dotenv').config();

console.log(process.env.FIRST_NAME);
console.log(process.env.LAST_NAME);
console.log(process.env.GROUP_NUMBER);
console.log(process.env.LIST_NUMBER);

require('./OS/index');

const fileSystem = require('./file-system');

fileSystem.createDirSync('test-folder');
fileSystem.writeFileSyncCustom('test-folder/test.txt', 'Hello user288');
console.log('Содержимое файла:', fileSystem.readFileSyncCustom('test-folder/test.txt'));
fileSystem.cleanNoiseSync('test-folder/test.txt');
console.log('После очистки шума:', fileSystem.readFileSyncCustom('test-folder/test.txt'));
fileSystem.copyFileSyncCustom('test-folder/test.txt', 'test-folder/copy.txt');
console.log('Содержимое копии:', fileSystem.readFileSyncCustom('test-folder/copy.txt'));
fileSystem.rewriteFileSync('test-folder/test.txt', 'New content');
console.log('После перезаписи:', fileSystem.readFileSyncCustom('test-folder/test.txt'));
fileSystem.clearFileSync('test-folder/test.txt');
console.log('После очистки файла:', fileSystem.readFileSyncCustom('test-folder/test.txt'));
fileSystem.removeDirSync('test-folder');
console.log('Папка test-folder удалена');

const bcrypt = require('bcrypt');

console.log('Текущий режим работы приложения:', process.env.MODE);

const passwords = [
  'password1','password2','password3','password4','password5',
  'password6','password7','password8','password9','password10',
  'password11','password12','password13'
];

async function hashPasswords() {
  for (const pw of passwords) {
    const start = Date.now();
    const hash = await bcrypt.hash(pw, 10); 
    const end = Date.now();
    console.log(`Пароль "${pw}" зашифрован за ${end - start} мс`);
  }
}

hashPasswords();