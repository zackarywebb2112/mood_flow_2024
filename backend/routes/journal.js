// routes/journal.js
const express = require('express');
const db = require('../db'); // Import the shared db instance
const router = express.Router();

const getCurrentLocalDate = () => {
   /* 
  This helper function returns an object containing:
  - fullDate: ISO 8601 formatted date and time (e.g., '2024-12-04T12:34:56.789Z').
  - fullTime: Locale-specific time as a string (e.g., '12:34:56 PM').
  - timezone: The local timezone string (e.g., 'America/New_York').
  */
  const now = new Date();
  return {
    fullDate: now.toISOString(),
    fullTime: now.toLocaleTimeString(),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  };
};

datem = getCurrentLocalDate()

// GET endpoint to fetch all journal entries
router.get('/', (req, res) => {
  /* 
  This endpoint retrieves all journal entries from the SQLite database.
  - On success: Returns a JSON array of journal entries.
  - On error: Sends a 500 status code with an error message.
  */
  db.all('SELECT * FROM journal', (err, rows) => {
    if (err) {
      res.status(500).json({ message: 'Error fetching journal entries.' });
    } else {
      res.json(rows);
    }
  });
});

// POST endpoint to save a new journal entry
router.post('/', (req, res) => {
   /* 
  This endpoint allows users to save a new journal entry.
  - Required fields: title (string) and content (string).
  - Automatically adds a timestamp and a default 'be_seen' value of 1.
  - On success: Returns the ID of the newly created journal entry.
  - On error: 
    - 400: Missing title or content.
    - 500: Database error.
  */
  const { title, content } = req.body;
  
  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required.' });
  }

  db.run(
    `INSERT INTO journal (title, content, timestamp, be_seen) VALUES (?, ?, ?, ?)`,
    [title, content, datem.fullDate, 1],
    function (err) {
      if (err) {
        return res.status(500).json({ message: 'Error saving journal entry.' });
      }

      res.status(201).json({ id: this.lastID, title, content });
    }
  );
});

// Actual PATCH endpoint to update a journal entry
router.patch('/:id', (req, res) => {
   /* 
  This endpoint allows users to update specific fields of a journal entry.
  - Required field: id (in the URL).
  - Optional field: timestamp (in the request body).
  - On success: Returns a 200 status code with a success message.
  - On error:
    - 400: No fields provided to update.
    - 404: Journal entry not found.
    - 500: Database error.
  */

  const { id } = req.params; // Get the journal ID from the URL
  const { timestamp } = req.body; // Fields to be updated

  if (timestamp) {
    // Construct the SQL query dynamically
  const query = `UPDATE journal SET timestamp = ? WHERE id = ?`;

  db.run(query, [timestamp, id], function (err) {
    if (err) {
      res.status(500).json({ message: 'Error updating journal entry.' });
    } else if (this.changes === 0) {
      res.status(404).json({ message: 'Journal entry not found.' });
    } else {
      res.status(200).json({ message: 'Journal entry updated successfully.' });
    }
  });
  }
  // If no fields provided, return a 400 response
  else  {
    return res.status(400).json({ message: 'No fields to update provided.' });
  }
});

module.exports = router;
