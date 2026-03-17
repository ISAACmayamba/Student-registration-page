// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const db = require('./db'); // our database connection

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());            // allow requests from your frontend
app.use(bodyParser.json()); // parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true })); // parse form data

// Serve static frontend files from FRONTEND folder
app.use(express.static(path.join(__dirname, 'FRONTEND')));

// POST endpoint for registration
app.post('/api/register', async (req, res) => {
    const { name, studentId, email, program } = req.body;

    // Basic server-side validation
    if (!name || !studentId || !email || !program) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    // Validate student ID format (remove spaces)
    const cleanedStudentId = studentId.replace(/\s+/g, '');
    if (!/^[a-zA-Z0-9]{5,10}$/.test(cleanedStudentId)) {
        return res.status(400).json({ error: 'Student ID must be 5-10 alphanumeric characters.' });
    }

    // Email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        return res.status(400).json({ error: 'Invalid email format.' });
    }

    try {
        // Insert into database using parameterized query (prevents SQL injection)
        const [result] = await db.execute(
            'INSERT INTO students (name, student_id, email, program) VALUES (?, ?, ?, ?)',
            [name, cleanedStudentId, email, program]
        );

        res.status(201).json({ message: 'Registration successful!', id: result.insertId });
    } catch (error) {
        console.error('Database error:', error);
        // Handle duplicate entry errors
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'Student ID or Email already exists.' });
        }
        res.status(500).json({ error: 'Internal server error.' });
    }
});

// Catch-all: serve index.html for any unmatched routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'FRONTEND', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📂 Serving frontend from: ${path.join(__dirname, 'FRONTEND')}`);
});
