// db.js
const mysql = require('mysql2');

// Create a connection pool (better for handling multiple requests)
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',        // default XAMPP user
    password: '',        // default XAMPP password (empty)
    database: 'registration_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Export promise-based pool for async/await usage
module.exports = pool.promise();
