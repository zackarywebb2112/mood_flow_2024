// routes/journal.js
const express = require('express');
const db = require('../db'); // Import the shared db instance
const router = express.Router();

// GET endpoint to fetch all journal entries
router.post('/', (req, res) => {
  /*
This POST endpoint creates a new goal entry in the SQLite database.

Process:
1. It extracts data from the request body, including `title`, `description`, 
   `category`, `frequencyInterval`, `frequencyDigit`, `startDate`, `endDate`, 
   `progress`, `completedInFrequency`, `timesHitFrequency`, and `lastUpdate`.
2. Validates that the required fields (`title`, `description`, `category`, 
   `frequencyInterval`, and `frequencyDigit`) are provided.
3. If any required fields are missing or invalid, a 400 status code is returned 
   along with an appropriate error message.
4. If all validations pass, the data is inserted into the `current_goals` table.
5. If the database operation succeeds, a 201 status code is returned with 
   the created goal entry's data and its new `id`.
6. If there is an error during the insertion, a 500 status code is returned 
   with an error message.

Possible Responses:
- 201: A JSON object with the newly created goal entry.
- 400: A JSON object with an error message if required fields are missing or invalid.
- 500: A JSON object with an error message if there is an issue saving the goal entry.
*/

    const { title, description, category, frequencyInterval:freqInterval, frequencyDigit:freqDigit, startDate, endDate, progress, completedInFrequency, timesHitFrequency, lastUpdate} = req.body;
    
    if (!title || !category || !description) {
      return res.status(400).json({ message: 'Title, Description, Category are required.' });
    }
  
    if ( freqInterval === 'Select a frequency' || freqDigit === 'Select a category') {
      return res.status(400).json({ message: 'Frequency Interval and Repetition are required.' });
    }
  
      db.run(
        `INSERT INTO current_goals (title, description, category, frequencyInterval, frequencyDigit, startDate, endDate, progress, completedInFrequency, timesHitFrequency, lastUpdate) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [title, description, category, freqInterval, freqDigit, startDate, endDate, progress, completedInFrequency, timesHitFrequency, lastUpdate],
        function (err) {
          if (err) {
            console.log(err);
            return res.status(500).json({ message: 'Error saving goal entry.' });
          }
    
          res.status(201).json({ id: this.lastID, title, description, category, freqInterval, freqDigit, startDate, endDate, progress, completedInFrequency, timesHitFrequency, lastUpdate });
        }
      );
    
  });
  
  router.get('/', (req, res) => {
    /*
This GET endpoint retrieves all goal entries from the SQLite database.

Process:
1. It queries the `current_goals` table for all rows.
2. If an error occurs during the database query, a 500 status code 
   is returned along with an error message.
3. If the query is successful, the endpoint returns all rows in JSON format.

Possible Responses:
- 200: A JSON array of all goal entries.
- 500: A JSON object with an error message if there is an issue accessing the database.
*/

    db.all('SELECT * FROM current_goals', (err, rows) => {
      if (err) {
        res.status(500).json({ message: 'Error fetching journal entries.' });
      } else {
        res.status(200).json(rows);
      }
    });
  });

  // As of right now the progress field is reset when editing the entire
  // goal entry

  router.patch('/:id', (req, res) => {
    /*
    This patch request is designed to update any field for a specified goal entry
  
    The endpoint requires:
    - An id parameter in the URL
    - At least one field to update in the request body
  
    Handles various scenarios:
    - Dynamically updates any provided fields
    - Returns appropriate status codes for different scenarios
    - Provides informative error messages

    Possible Responses:
    500: General error in trying to update the goal entry
    404: The goal entry is not found in the database
    200: The goal was updated successfully
    400: No fields were passed in the request
    */
    
    const { id } = req.params; // Get the goal ID from the URL
    const updateFields = req.body; // All fields to be updated
  
    // Check if there are any fields to update
    if (Object.keys(updateFields).length === 0) {
      return res.status(400).json({ message: 'No fields to update provided.' });
    }
  
    // Dynamically construct the SQL query
    const setClause = Object.keys(updateFields)
      .map(field => `${field} = ?`)
      .join(', ');
    
    const query = `UPDATE current_goals SET ${setClause} WHERE id = ?`;
    
    // Prepare values for the query (field values + id)
    const values = [
      ...Object.values(updateFields),
      id
    ];
    
    // Execute the dynamic update query
    db.run(query, values, function (err) {
      if (err) {
        console.error('Database update error:', err);
        return res.status(500).json({ message: 'Error updating goal entry.', error: err.message });
      } 
      
      if (this.changes === 0) {
        return res.status(404).json({ message: 'Goal entry not found.' });
      } 
      
      // Successful update
      res.status(200).json({ 
        message: 'Goal entry updated successfully.',
        updatedFields: Object.keys(updateFields)
      });
    });
  });

   // Actual PATCH endpoint to update progress
router.patch('/progress/:id', (req, res) => {
  /*
  This patch request endpoint is for handeling the progress bar as the
  dynamic patch endpoing doesn't handle it correctly.

  Needs to to have an id and a progress increment or decrement value

  Possible Responses:
  500: General error in trying to update the goal entry
  404: The goal entry is not found in the database
  200: The goal was updated successfully
  400: No fields were passed in the request
  */ 
  
  const { id } = req.params; // Get the goal ID from the URL
  const { progress } = req.body; // Fields to be updated

  if (progress) {
    // Construct the SQL query dynamically
  const query = `UPDATE current_goals SET progress = progress + ? WHERE id = ?`;

  db.run(query, [progress, id], function (err) {
    if (err) {
      res.status(500).json({ message: 'Error updating goal entry.' });
    } else if (this.changes === 0) {
      res.status(404).json({ message: 'Goal entry not found.' });
    } else {
      res.status(200).json({ message: 'Goal entry updated successfully.' });
    }
  });
  }
  // If no fields provided, return a 400 response
  else  {
    return res.status(400).json({ message: 'No fields to update provided.' });
  }
});

router.delete('/:id', (req,res) => {
  /* 
  This delete endpoint gets the id of the goal entry that the user specified in the 
  front end and then tries to delete it from the SQLite database. 

  Possible Responses:
  If the request is successful the entry is deleted and a 200 message is returned
  If the specified entry is not found for whatever reason in the database, a 404 message is returned
  along with a message.
  If there is a general error a 500 message is sent and message saying there was an error.
  If no id is given in the delete request then a 400 message is sent back, and the
  request does not go through. 
*/
  const { id } = req.params; // Get the goal ID from the URL
  
  if (id){
    const query = 'DELETE FROM current_goals WHERE id == ?';

    db.run(query, [id], function (err) {
      if (err) {
        res.status(500).json({ message: 'Error deleting goal entry.' });
      } else if (this.changes === 0) {
        res.status(404).json({ message: 'Goal entry not found.' });
      } else {
        res.status(200).json({ message: 'Goal entry deleted successfully.' });
      }
    });
  }

  // If no id provided, return a 400 response
  else  {
    return res.status(400).json({ message: 'No goal to delete provided.' });
  }
});

module.exports = router;
