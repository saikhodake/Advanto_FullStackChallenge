const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json()); // 👈 important

// Load routes
const userRoutes = require("./routes/user");
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
