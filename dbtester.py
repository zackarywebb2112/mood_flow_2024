import sqlite3


if __name__ == "__main__":
    connection = sqlite3.connect('database/moodflow.db')
    cursor = connection.cursor()
    # cursor.execute('''SELECT * FROM journal''')
    cursor.execute('''SELECT * FROM current_goals''')
    #cursor.execute('''SELECT * FROM mood''')
    #cursor.execute('''SELECT * FROM quotes''')
    rows = cursor.fetchall()
    for row in rows:
        print(row)
    
   