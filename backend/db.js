const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./cart.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId TEXT,
      name TEXT,
      price REAL,
      qty INTEGER,
      userId TEXT DEFAULT 'user1'
    )
  `);
});

module.exports = db;