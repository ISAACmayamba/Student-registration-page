# Student Registration System

A web application for student registration at Cavendish University, built with Node.js, Express, and MySQL.

## Features

- Student registration form with validation
- RESTful API for registration
- MySQL database integration
- Responsive dark-themed UI
- Server-side validation and error handling
- Duplicate prevention (student ID and email)

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Frontend**: HTML, CSS, JavaScript
- **Dependencies**: mysql2, body-parser, cors

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Installation

1. Clone or download the project files.

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the MySQL database:
   - Create a new database (e.g., `student_registration`)
   - Run the SQL script in `FRONTEND/database.SQL` to create the `students` table

4. Configure database connection:
   - Edit `db.js` with your MySQL credentials:
     ```javascript
     const dbConfig = {
         host: 'localhost',
         user: 'your_username',
         password: 'your_password',
         database: 'student_registration'
     };
     ```

## Running the Application

1. Start the server:
   ```bash
   npm start
   ```

2. Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### POST /api/register

Registers a new student.

**Request Body:**
```json
{
  "name": "John Doe",
  "studentId": "S12345",
  "email": "john.doe@example.com",
  "program": "Computer Science"
}
```

**Response:**
- Success (201): `{"message": "Registration successful!", "id": 1}`
- Error (400/409/500): `{"error": "Error message"}`

**Validation Rules:**
- All fields are required
- Student ID: 5-10 alphanumeric characters
- Email: Valid email format
- Program: Must be one of the predefined options

## Project Structure

```
/
├── server.js          # Main server file
├── db.js              # Database connection
├── package.json       # Dependencies and scripts
├── FRONTEND/
│   ├── index.html     # Registration form
│   ├── style.CSS      # Styling
│   ├── script.js      # Frontend JavaScript
│   ├── database.SQL   # Database schema
│   └── server.js      # (Note: This might be a duplicate)
└── README.md          # This file
```

## Usage

1. Fill out the registration form with student details
2. Click "Register" to submit
3. View success/error messages
4. Data is stored in the MySQL database

## Development

- Frontend files are served statically from the `FRONTEND` directory
- API routes are prefixed with `/api`
- All other routes serve the main HTML page (SPA-style)

## Troubleshooting

- **Database connection errors**: Check MySQL server is running and credentials are correct
- **Port already in use**: Change the PORT variable in `server.js`
- **CORS errors**: Ensure the frontend is served from the same origin or configure CORS properly

## License

This project is for educational purposes.