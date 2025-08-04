// db.js
const mysql = require('mysql2/promise');

// creating a connection pool
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'YvLZ@908',
  database: 'complaint_portal',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool;
