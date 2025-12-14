// server.js (Express API)
const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());  // Allow cross-origin requests for development

app.post("/api/contact", (req, res) => {
  const { name, email, phoneNumber, message } = req.body;

  if (!name || !email || !phoneNumber || !message) {
    return res.status(400).json({ message: "Missing required fields." });
  }

  // Create content for the .txt file
  const fileContent = `
  Name: ${name}
  Email: ${email}
  Phone Number: ${phoneNumber}
  Message: ${message}
  Date: ${new Date().toLocaleString()}
  ----------------------------------------
  `;

  // Log the content to the console for debugging
  console.log("Writing to file:", fileContent);

  // Define file path (ensure it's an absolute path to avoid issues)
  const filePath = path.join(__dirname, 'submissions.txt');

  // Append to the submissions.txt file
  fs.appendFile(filePath, fileContent, (err) => {
    if (err) {
      console.error("Error writing to file:", err.message, err.stack);
      return res.status(500).json({ message: "Error saving submission." });
    }

    console.log("File saved successfully!");
    res.status(200).json({ message: "Submission saved successfully!" });
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
