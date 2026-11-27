const Database = require("better-sqlite3");
const path = require("path");
const db = new Database(path.join(__dirname, "database", "coffee.db"));

db.exec(`
    CREATE TABLE IF NOT EXISTS Orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        size TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        price REAL NOT NULL,
        completed INTEGER DEFAULT 0
    )
`);

module.exports = db;
