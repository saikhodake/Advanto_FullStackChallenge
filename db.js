const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",          // 👈 replace with your MySQL username
  password: "root1234",  // 👈 replace with your MySQL password
  database: "store_ratings" // 👈 database we’ll create soon
});

db.connect(err => {
  if (err) {
    console.error("MySQL connection failed:", err);
    return;
  }
  console.log("✅ MySQL connected!");
});

module.exports = db;
