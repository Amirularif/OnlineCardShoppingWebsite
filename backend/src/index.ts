import express from "express";
import cardsRouter from "./routes/cards.js";
import authRouter from "./routes/auth.js";
import { db } from "./db.js";
import swaggerUi from "swagger-ui-express";
import {openapi} from "./openapi.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express(); // create the server app
const PORT = 5000;     // its "door number" on your PC

app.use(cors({ origin: "http://localhost:3000", credentials: true}));
app.use(express.json()); // lets us read JSON sent by React
app.use(cookieParser()); // lets us read cookies

// When someone GETs /api/health, reply with JSON
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "My first backend!" });
});

//Test Cards data from DB
app.get("/api/db-test", async (req, res) => {
  const[rows] = await db.query("SELECT id, name, price FROM cards");
  res.json(rows);
})

// Card pictures, e.g. /images/singles/mew.png
app.use("/images", express.static("images"));

// User Data
app.use("/api/auth", authRouter)

// Cards data
app.use("/api/cards", cardsRouter);

// Swagger docs
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openapi));

// Start waiting for requests
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});