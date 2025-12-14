const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// API endpoint to save order data
app.post("/save-order", (req, res) => {
  const orderData = JSON.stringify(req.body, null, 2);

  fs.appendFile("order.txt", orderData + "\n\n", (err) => {
    if (err) {
      console.error("Error saving order:", err);
      return res.status(500).json({ message: "Failed to save order" });
    }
    res.json({ message: "Order saved successfully!" });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
