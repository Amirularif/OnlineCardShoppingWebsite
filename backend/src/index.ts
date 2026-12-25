import express from "express";
import cardsRouter from "./routes/cards.js";

const app = express(); // create the server app
const PORT = 5000;     // its "door number" on your PC

app.use(express.json()); // lets us read JSON sent by React

// When someone GETs /api/health, reply with JSON
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "My first backend!" });
});

app.get("/api/hello", (req, res) => {
    res.json({
        status: "ok",
        message: "Hello Bro!"
    });
});


// Cards data
app.use("/api/cards", cardsRouter);

// Start waiting for requests
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});