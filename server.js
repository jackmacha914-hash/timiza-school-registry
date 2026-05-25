const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// School Registry
const schools = [
  {
    code: "JUDAH",
    name: "Judah Care Academy",
    url: "https://judahcareacademy.onrender.com"
  },
  {
    code: "LUCKY",
    name: "Lucky Junior School",
    url: "https://luckyjuniorschool.onrender.com"
  }
];

// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Timiza School Registry API Running"
  });
});

// Get all schools
app.get("/api/schools", (req, res) => {
  res.json({
    success: true,
    total: schools.length,
    schools
  });
});

// Get single school by code
app.get("/api/schools/:code", (req, res) => {

  // Normalize input
  const enteredCode = req.params.code.trim().toUpperCase();

  // Find school
  const school = schools.find(
    s => s.code.trim().toUpperCase() === enteredCode
  );

  // If not found
  if (!school) {
    return res.status(404).json({
      success: false,
      message: "School not found"
    });
  }

  // Success response
  res.json({
    success: true,
    school
  });
});

// Server Port
const PORT = process.env.PORT || 3000;

// Start Server
app.listen(PORT, () => {
  console.log(`Registry server running on port ${PORT}`);
});