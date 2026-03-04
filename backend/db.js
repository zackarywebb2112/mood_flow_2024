const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// Define the database path
const parentDir = path.dirname(process.cwd());
const dbDir = path.join(parentDir, 'database');
const dbPath = path.join(dbDir, 'moodflow.db');

// Ensure the database directory exists
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Initialize the SQLite database
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to SQLite database:', err);
  } else {
    console.log('Connected to the SQLite database.');
  }
});

module.exports = db;
