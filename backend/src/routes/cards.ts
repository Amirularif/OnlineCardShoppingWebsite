import { Router } from "express";
import type { RowDataPacket } from "mysql2";
import {db} from "../db.js";

// Shape of card
interface Card extends RowDataPacket{
    id: number;
    type: "single" | "graded";
    title: string;
    name: string;
    description: string;
    stock: number;
    price: number;
    image: string;
    rarity: string;
    code: string;
    set: string;
    condition: string;
}

const SELECT_CARDS = "SELECT id, type, title, name, description, stock, price, image, rarity, code," +
  "set_name AS 'set', card_condition AS 'condition' FROM cards";
const router = Router();

// GET all card
router.get("/", async (req, res) => {
  const { name, maxPrice, minPrice, type } = req.query;
  const conditions: string[] = [];          // the SQL parts
  const values: (string | number)[] = [];   // what fills each ?

  if (typeof name === "string") {
    conditions.push("name LIKE ?");
    values.push(`%${name}%`); // % means "anything here"
  }

  if (typeof maxPrice === "string") {
    if (Number.isNaN(Number(maxPrice))) {
      res.status(400).json({ message: "maxPrice must be a number" });
      return;
    }
    conditions.push("price <= ?");
    values.push(Number(maxPrice)); 
  }

  if (typeof minPrice === "string") {
    if (Number.isNaN(Number(minPrice))) {
      res.status(400).json({ message: "minPrice must be a number" });
      return;
    }
    conditions.push("price >= ?");
    values.push(Number(minPrice)); 
  }

  if (typeof type === "string") {
    conditions.push("type = ?");
    values.push(type); 
  }

  let sql = SELECT_CARDS;
  if (conditions.length > 0) {
    sql += " WHERE " + conditions.join(" AND ");
  }

  const [cards] = await db.query<Card[]>(sql, values);
  res.json(cards);
});

// GET one card
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    res.status(400).json({ message: "id must be a number" });
    return;
  }

  const [cards] = await db.query<Card[]>(SELECT_CARDS + " WHERE id = ?", [id]);
  const card = cards[0]; // the first (and only) match

  if (!card) {
    res.status(404).json({ message: "Card not found" });
    return;
  }

  res.json(card);
});

export default router;