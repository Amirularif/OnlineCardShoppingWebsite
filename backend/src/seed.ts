import type { ResultSetHeader } from "mysql2";
import { db } from "./db.js";
import singles from "./data/cardsData.json" with { type: "json" };
import graded from "./data/gradedcardsData.json" with { type: "json" };
import boosters from "./data/boostersData.json" with { type: "json" };

interface NewProduct {
  title: string;
  name: string;
  description: string;
  stock: number;
  price: number;
  image: string;
  set: string;
}

let added = 0;

// Adds a product and returns its new id, or null if it is already in the table
async function addProduct(type: string, product: NewProduct) {
  const [existing] = await db.query<any[]>(
    "SELECT id FROM products WHERE type = ? AND name = ? AND image = ?",
    [type, product.name, product.image]
  );
  if (existing.length > 0) return null;

  const [result] = await db.query<ResultSetHeader>(
    `INSERT INTO products (type, title, name, description, stock, price, image, set_name)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      type, product.title, product.name, product.description,
      product.stock, product.price, product.image, product.set,
    ]
  );
  added++;
  return result.insertId;
}

const allCards = [
  ...singles.map((card) => ({ ...card, type: "single" })),
  ...graded.map((card) => ({ ...card, type: "graded" })),
];

for (const card of allCards) {
  const id = await addProduct(card.type, card);
  if (id === null) continue;
  await db.query(
    "INSERT INTO card_details (product_id, rarity, code, card_condition) VALUES (?, ?, ?, ?)",
    [id, card.rarity, card.code, card.condition]
  );
}

for (const booster of boosters) {
  const id = await addProduct("booster", booster);
  if (id === null) continue;
  await db.query("INSERT INTO booster_details (product_id, packs) VALUES (?, ?)", [id, booster.packs]);
}

console.log(`Added ${added} products`);
await db.end(); // close the connection so the script can finish
