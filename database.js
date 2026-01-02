const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./shop.db', (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');

        // Create Enquiries Table
        db.run(`CREATE TABLE IF NOT EXISTS enquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            contact TEXT,
            type TEXT,
            message TEXT,
            date TEXT
        )`);

        // Create Admin Table
        db.run(`CREATE TABLE IF NOT EXISTS admins (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            password TEXT
        )`, (err) => {
            if (!err) {
                // Insert default admin if not exists (admin/admin123)
                // In production, use hashed passwords!
                const insert = 'INSERT OR IGNORE INTO admins (username, password) VALUES (?, ?)';
                db.run(insert, ["admin", "admin123"]);
            }
        });

        // Create Products Table
        db.run(`CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            brand TEXT,
            model TEXT,
            category TEXT,
            quality TEXT,
            stock INTEGER DEFAULT 0,
            price REAL
        )`);
    }
});

module.exports = db;
