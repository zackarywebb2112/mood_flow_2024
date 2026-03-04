const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 5001;

// Middleware to parse JSON bodies
app.use(bodyParser.json());
app.use(cors())

// Initialize SQLite database
// const db = new sqlite3.Database('C:/Users/Noah/Documents/GitHub/GroupSea/database/journal.db'); 

// Create the journal table
// The categories will be defined as such: 1 = Personal, 2 = Mental, 3 = Physical, 4 = Spiritual, 5 = Family 
// The frequencies will be defined as such: 1 = Daily, 2 = Every Week, 3 = Every 2 Weeks, 4 = Every Month, 5 = Every Year
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS current_goals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      category INTEGER NOT NULL, 
      frequencyInterval INTEGER NOT NULL,
      frequencyDigit INTEGER NOT NULL,
      startDate DATE NOT NULL,
      endDate DATE NOT NULL
    )
  `);
});

// app.get('/journal', (req, res) => {
//   db.all('SELECT * FROM journal_entries', (err, rows) => {
//     if (err) {
//       res.status(500).json({ message: 'Error fetching journal entries.' });
//     } else {
//       res.json(rows);
//     }
//   });
// });

// // Endpoint to handle saving new journal entries
// app.post('/journal', (req, res) => {
//   const { title, content } = req.body;
    
//   if (!title || !content) {
//     return res.status(400).json({ message: 'Title and content are required.' });
//   }

//   db.run(
//     `INSERT INTO journal_entries (title, content) VALUES (?, ?)`,
//     [title, content],
//     function (err) {
//       if (err) {
//         return res.status(500).json({ message: 'Error saving journal entry.' });
//       }

//       res.status(201).json({ id: this.lastID, title, content });
//     }
//   );
// });

// // Start the server
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });
