const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "..", "data", "items.json");

function readData() {
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data);
}

function writeData(data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function createItem(item) {
    const items = readData();
    items.push(item);
    writeData(items);
    return item;
}

function getAllItems() {
    return readData();
}

function updateItem(id, updatedItem) {
    const items = readData();
    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
        return null;
    }

    items[index] = { ...items[index], ...updatedItem };
    writeData(items);
    return items[index];
}

function deleteItem(id) {
    const items = readData();
    const filteredItems = items.filter(item => item.id !== id);

    if (items.length === filteredItems.length) {
        return false;
    }

    writeData(filteredItems);
    return true;
}

module.exports = {
    createItem,
    getAllItems,
    updateItem,
    deleteItem
};