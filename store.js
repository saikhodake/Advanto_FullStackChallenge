const express = require("express");
const db = require("../db");
const router = express.Router();

// 👉 Get all stores
router.get("/", (req, res) => {
  const query = `
    SELECT s.id, s.name, s.address,
           COALESCE(AVG(r.rating), 0) AS average_rating
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
    GROUP BY s.id;
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    res.json(results);
  });
});

module.exports = router;
