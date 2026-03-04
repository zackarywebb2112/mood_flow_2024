// main Express script (e.g., app.js)
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const db = require('./db'); // Import the shared db instance
const journal = require('./routes/journal'); // Journal routes
const goal = require('./routes/goal');

const app = express();
const PORT = 5001;

// Middleware to parse JSON bodies
app.use(bodyParser.json());
app.use(cors());

// Initialize tables in the database
db.serialize(() => {
  // Create the 'journal' table
  db.run(`
    CREATE TABLE IF NOT EXISTS journal (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_DATE,
      be_seen INTEGER NOT NULL
    );
  `);

  // Create the 'goal' table
  // The categories will be defined as such: 1 = Personal, 2 = Mental, 3 = Physical, 4 = Spiritual, 5 = Family 
// The frequencies will be defined as such: 1 = Daily, 2 = Every Week, 3 = Every 2 Weeks, 4 = Every Month, 5 = Every Year
  db.run(`
    CREATE TABLE IF NOT EXISTS current_goals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      category INTEGER NOT NULL, 
      frequencyInterval INTEGER NOT NULL,
      frequencyDigit INTEGER NOT NULL,
      startDate DATE NOT NULL,
      endDate DATE NOT NULL,
      progress INT NOT NULL, 
      completedInFrequency INT NOT NULL,
      timesHitFrequency INT NUT NULL,
      lastUpdate DATE
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS mood (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp DATETIME DEFAULT CURRENT_DATE,
      mood INTEGER,
      be_seen INTEGER NOT NULL
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS quotes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      content TEXT NOT NULL
    );
  `);
});


// Journal Routes
app.use('/journal', journal);

// Goal Routes
app.use('/goal', goal);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
