const { sortStrings } = require('./modules/string-sort');
const { loadData } = require('./modules/fetch-data');
const { createDirSync, writeFileSyncCustom } = require('./file-system');

(async () => {
    const { data, isLoading, error } = await loadData('https://jsonplaceholder.typicode.com/users');

    if (error) return console.log('Ошибка загрузки:', error);
    const names = data.map(user => user.name);
    const emails = data.map(user => user.email);
    const sortedNames = sortStrings(names);
    createDirSync('users');
    writeFileSyncCustom('users/names.txt', sortedNames.join('\n'));
    writeFileSyncCustom('users/emails.txt', emails.join('\n'));

    console.log('Имена и почты пользователей сохранены в папку users.');
})();