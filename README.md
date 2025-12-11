<<<<<<< HEAD
# Contact Book Application

A full-stack contact book application with MongoDB integration that demonstrates CRUD operations through both a web interface and MongoDB shell.

## Features

- Create, Read, Update, and Delete contacts
- Web-based user interface
- MongoDB shell integration
- Real-time synchronization between web app and database
- Responsive design

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm (comes with Node.js)

## Installation

1. Clone or download this repository
2. Navigate to the backend directory:
   ```
   cd backend
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Make sure MongoDB is running on your system:
   ```
   mongod
   ```

## Running the Application

1. Start the backend server:
   ```
   cd backend
   node server.js
   ```
   The server will start on port 5000.

2. Open the frontend:
   - Open `frontend/index.html` in your web browser
   - Or serve it using a local server

## Using the Web Interface

1. Add new contacts using the form at the top
2. View all contacts in the list below the form
3. Edit or delete contacts using the buttons on each contact card
4. Search for contacts using the search box

## MongoDB Shell Integration

The application automatically synchronizes with MongoDB shell operations:

1. Open MongoDB shell:
   ```
   mongo
   ```

2. Switch to the contactbook database:
   ```
   use contactbook
   ```

3. Perform CRUD operations directly in the shell:
   ```javascript
   // Create
   db.contacts.insertOne({ name: "John Doe", email: "john@example.com", phone: "123-456-7890", address: "123 Main St" })
   
   // Read
   db.contacts.find().pretty()
   
   // Update
   db.contacts.updateOne({ name: "John Doe" }, { $set: { phone: "098-765-4321" } })
   
   // Delete
   db.contacts.deleteOne({ name: "John Doe" })
   ```

4. Refresh the web application to see changes made in the MongoDB shell

## API Endpoints

- `GET /api/contacts` - Get all contacts
- `GET /api/contacts/:id` - Get a specific contact
- `POST /api/contacts` - Create a new contact
- `PUT /api/contacts/:id` - Update a contact
- `DELETE /api/contacts/:id` - Delete a contact

## Project Structure

```
contact-book-app/
├── backend/
│   ├── server.js       # Main server file
│   ├── package.json    # Dependencies and scripts
│   └── node_modules/   # Installed dependencies
└── frontend/
    ├── index.html      # Main HTML file
    ├── styles.css      # Styling
    └── script.js       # Frontend logic
```

## How It Works

1. **Backend**: Node.js with Express.js handles API requests and communicates with MongoDB
2. **Database**: MongoDB stores contact information in the `contacts` collection
3. **Frontend**: HTML/CSS/JavaScript provides the user interface
4. **Integration**: Both the web app and MongoDB shell work directly with the same database, ensuring automatic synchronization

## Troubleshooting

1. If the server won't start, make sure MongoDB is running
2. If you see connection errors, check that MongoDB is listening on port 27017
3. If the frontend doesn't load, try serving it with a local server instead of opening the file directly

## License

This project is open source and available under the MIT License.
=======
# MangoDB1
website
>>>>>>> 57e9e63fd0c4678c05875878fb38334fdedb9dda
