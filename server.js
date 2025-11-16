const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// -----------------------
// ROUTE 1: Random Quote
// -----------------------
const quotes = [
    "Success is not final, failure is not fatal.",
    "Courage is grace under pressure.",
    "Do it now. Sometimes later becomes never.",
    "Dream big. Start small. Act now."
];

app.get("/quote", (req, res) => {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    res.json({ quote: random });
});

// -----------------------
// ROUTE 2: Currency Converter
// -----------------------
// Simple conversion: USD → INR
const USD_TO_INR = 84.5;

app.get("/convert", (req, res) => {
    const amount = Number(req.query.amount);

    if (!amount) {
        return res.status(400).json({ error: "Send ?amount=NUMBER" });
    }

    const converted = amount * USD_TO_INR;
    res.json({
        from: "USD",
        to: "INR",
        original: amount,
        converted: converted
    });
});

// -----------------------
// ROUTE 3: Fake Weather Generator
// -----------------------
app.get("/weather", (req, res) => {
    const city = req.query.city || "Unknown";

    // Dummy weather generator
    const temperature = (Math.random() * (35 - 18) + 18).toFixed(1);
    const humidity = Math.floor(Math.random() * 50) + 40;

    res.json({
        city: city,
        temperature: temperature,
        humidity: humidity,
        condition: "Cloudy"
    });
});

// -----------------------
// BONUS ROUTE: Echo
// -----------------------
app.post("/echo", (req, res) => {
    res.json({
        message: "Received your data!",
        yourData: req.body
    });
});

const port = 3000;
app.listen(port, () =>
    console.log("Useful API running on port " + port)
);
