import { Router } from "express";
import type { RowDataPacket } from "mysql2";
import {db} from "../db.js";

// Shape of product. Cards have no packs, and booster boxes have no rarity, code or condition.
interface Product extends RowDataPacket{
    id: number;
    type: "single" | "graded" | "booster";
    title: string;
    name: string;
    description: string;
    stock: number;
    price: number;
    image: string;
    set: string;
    rarity: string | null;
    code: string | null;
    condition: string | null;
    packs: number | null;
}

// LEFT JOIN keeps every product, and fills in null when it has no row in that details table
const SELECT_PRODUCTS = `SELECT id, type, title, name, description, stock, price, image,
    set_name AS 'set', rarity, code, card_condition AS 'condition', packs
  FROM products
  LEFT JOIN card_details ON card_details.product_id = products.id
  LEFT JOIN booster_details ON booster_details.product_id = products.id`;
const router = Router();

// GET all products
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

  let sql = SELECT_PRODUCTS;
  if (conditions.length > 0) {
    sql += " WHERE " + conditions.join(" AND ");
  }
  sql += " ORDER BY id";

  const [products] = await db.query<Product[]>(sql, values);
  res.json(products);
});

// GET one product
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    res.status(400).json({ message: "id must be a number" });
    return;
  }

  const [products] = await db.query<Product[]>(SELECT_PRODUCTS + " WHERE id = ?", [id]);
  const product = products[0]; // the first (and only) match

  if (!product) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  res.json(product);
});

export default router;