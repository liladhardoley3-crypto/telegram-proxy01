const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
app.use(bodyParser.json());

app.post("/webhook", async (req, res) => {
  try {
    await axios.post(
      "https://roomreward.com/bot.php",
      req.body,
      { headers: { "Content-Type": "application/json" } }
    );
    res.send("OK");
  } catch (e) {
    res.status(500).send("Error");
  }
});

app.get("/", (req, res) => {
  res.send("Telegram Proxy Running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Proxy started"));
