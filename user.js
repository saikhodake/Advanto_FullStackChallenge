const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

// 👉 Signup with validations
router.post("/signup", (req, res) => {
  const { name, email, password, address, role } = req.body;

  // ✅ Name validation: 20–60 chars
  if (!name || name.length < 20 || name.length > 60) {
    return res
      .status(400)
      .json({ error: "Name must be between 20 and 60 characters" });
  }

  // ✅ Address validation: max 400 chars
  if (!address || address.length > 400) {
    return res
      .status(400)
      .json({ error: "Address must not exceed 400 characters" });
  }

  // ✅ Password validation: 8–16 chars, at least 1 uppercase + 1 special char
  const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;
  if (!passwordRegex.test(password)) {
    return res.status(400).json({
      error:
        "Password must be 8–16 characters, include at least 1 uppercase letter and 1 special character",
    });
  }

  // Hash password
  const hashed = bcrypt.hashSync(password, 8);

  // Insert into DB
  const query =
    "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)";
  db.query(
    query,
    [name, email, hashed, address, role || "USER"],
    (err, result) => {
      if (err) return res.status(400).json({ error: err.sqlMessage });
      res.json({ message: "✅ User registered successfully!" });
    }
  );
});

// 👉 Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], (err, rows) => {
    if (err || rows.length === 0) {
      return res.status(400).json({ error: "User not found" });
    }

    const user = rows[0];
    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      "secretkey",
      { expiresIn: "1h" }
    );

    res.json({ token, role: user.role, name: user.name });
  });
});

// 👉 Update password (User / Owner)
router.put("/update-password", (req, res) => {
  const { email, oldPassword, newPassword } = req.body;

  if (!email || !oldPassword || !newPassword) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // ✅ Password validation again
  const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;
  if (!passwordRegex.test(newPassword)) {
    return res.status(400).json({
      error:
        "New password must be 8–16 characters, include at least 1 uppercase letter and 1 special character",
    });
  }

  db.query("SELECT * FROM users WHERE email = ?", [email], (err, rows) => {
    if (err || rows.length === 0) {
      return res.status(400).json({ error: "User not found" });
    }

    const user = rows[0];
    if (!bcrypt.compareSync(oldPassword, user.password)) {
      return res.status(401).json({ error: "Old password is incorrect" });
    }

    const hashed = bcrypt.hashSync(newPassword, 8);

    db.query(
      "UPDATE users SET password = ? WHERE email = ?",
      [hashed, email],
      (err) => {
        if (err) return res.status(500).json({ error: err.sqlMessage });
        res.json({ message: "✅ Password updated successfully" });
      }
    );
  });
});

module.exports = router;
