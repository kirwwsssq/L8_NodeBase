require('dotenv').config({
  path: `.env.${process.env.NODE_ENV || 'development'}`
});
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

  console.log('\nВывод: bcrypt работает медленно специально для защиты от брутфорса.');
}

hashPasswords();