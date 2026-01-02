const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./shop.db');

db.all("PRAGMA table_info(products)", (err, rows) => {
    if (err) {
        console.error(err);
    } else {
        console.log(rows);
    }
});
