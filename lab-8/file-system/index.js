const fs = require('fs');
const path = require('path');

function writeFileSyncCustom(filePath, data) {
    fs.writeFileSync(filePath, data, 'utf-8');
}

function readFileSyncCustom(filePath) {
    return fs.readFileSync(filePath, 'utf-8');
}

function rewriteFileSync(filePath, newData) {
    fs.writeFileSync(filePath, newData, 'utf-8');
}

function clearFileSync(filePath) {
    fs.writeFileSync(filePath, '', 'utf-8');
}

function cleanNoiseSync(filePath) {
    const text = fs.readFileSync(filePath, 'utf-8');
    const cleaned = text.replace(/\d/g, '').toLowerCase();
    fs.writeFileSync(filePath, cleaned, 'utf-8');
}

function copyFileSyncCustom(sourcePath, destinationPath) {
    fs.copyFileSync(sourcePath, destinationPath);
} 
function createDirSync(folderPath) {
    if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath);
    }
}

function removeDirSync(folderPath) {
    if (fs.existsSync(folderPath)) {
        fs.rmSync(folderPath, { recursive: true, force: true });
    }
}
function printAllFiles(dir) {
    const items = fs.readdirSync(dir, { withFileTypes: true });

    for (const item of items) {
        if (['node_modules', '.git'].includes(item.name)) continue;

        const fullPath = path.join(dir, item.name);

        if (item.isDirectory()) {
            printAllFiles(fullPath);
        } else {
            console.log(fullPath);
        }
    }
}
function clearProject(dir) {
    const items = fs.readdirSync(dir, { withFileTypes: true });

    for (const item of items) {
        if (['node_modules', '.git'].includes(item.name)) continue;

        const fullPath = path.join(dir, item.name);

        if (item.isDirectory()) {
            clearProject(fullPath);
        } else {
            fs.rmSync(fullPath, { force: true });
        }
    }
}
module.exports = {
    writeFileSyncCustom,
    readFileSyncCustom,
    rewriteFileSync,
    clearFileSync,
    cleanNoiseSync,
    copyFileSyncCustom,
    createDirSync,
    removeDirSync,
    printAllFiles,
    clearProject
};