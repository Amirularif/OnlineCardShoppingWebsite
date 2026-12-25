import { db } from "./db.js";
import singles from "./data/cardsData.json" with { type: "json" };
import graded from "./data/gradedcardsData.json" with { type: "json" };

// Join both lists and label each card with its type
const allCards = [
  ...singles.map((card) => ({ ...card, type: "single" })),
  ...graded.map((card) => ({ ...card, type: "graded" })),
];

let added = 0;

for (const card of allCards) {
  // Skip cards that are already in the table
  const [existing] = await db.query<any[]>(
    "SELECT id FROM cards WHERE type = ? AND name = ? AND code = ?",
    [card.type, card.name, card.code]
  );
  if (existing.length > 0) continue;

  await db.query(
    `INSERT INTO cards
      (type, title, name, description, stock, price, image, rarity, code, set_name, card_condition)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      card.type, card.title, card.name, card.description, card.stock, card.price,
      card.image, card.rarity, card.code, card.set, card.condition,
    ]
  );
  added++;
}

console.log(`Added ${added} cards`);
await db.end(); // close the connection so the script can finish
