const fs = require('fs');
const path = require('path');
const DATA_PATH = path.join(__dirname, '../../products.json');

const readJSON = () => {
    const data = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(data);
};

const writeJSON = (data) => {
    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
};

module.exports = { readJSON, writeJSON };