function sortStrings(arr) {
    return arr.sort((a, b) => {
        const strA = a.replace(/\s/g, '').toLowerCase();
        const strB = b.replace(/\s/g, '').toLowerCase();
        return strA.localeCompare(strB);
    });
}

module.exports = { sortStrings };