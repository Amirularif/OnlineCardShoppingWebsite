import express from "express";
import productsRouter from "./routes/products.js";
import authRouter from "./routes/auth.js";
import cartRouter from "./routes/cart.js";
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

// Card pictures, e.g. /images/singles/mew.png
app.use("/images", express.static("images"));

// User Data
app.use("/api/auth", authRouter)

// Products (singles, graded cards and booster boxes)
app.use("/api/products", productsRouter);

// Carts data
app.use("/api/cart", cartRouter);

// Swagger docs
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openapi));

// Start waiting for requests
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});