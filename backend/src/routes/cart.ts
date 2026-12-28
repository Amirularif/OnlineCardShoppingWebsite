import { Router } from "express";
import type { RowDataPacket } from "mysql2";
import { db } from "../db.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();
router.use(requireAuth); // every cart route needs a logged-in user

// GET /api/cart -> the logged-in user's cart
router.get("/", async (req, res) => {
  const [items] = await db.query<RowDataPacket[]>(
    `SELECT cart_items.quantity, cards.id, cards.type, cards.title, cards.name,
            cards.description, cards.stock, cards.price, cards.image, cards.rarity,
            cards.code, cards.set_name AS 'set', cards.card_condition AS 'condition'
     FROM cart_items
     JOIN cards ON cards.id = cart_items.card_id
     WHERE cart_items.user_id = ?
     ORDER BY cart_items.id`,
    [res.locals.userId]
  );
  res.json({ items });
});



// POST /api/cart/items -> add one card
router.post("/items", async (req, res) => {
  const { cardId } = req.body ?? {};

  if (!Number.isInteger(cardId)) {
    res.status(400).json({ message: "cardId must be a number" });
    return;
  }

  const [cards] = await db.query<RowDataPacket[]>(
    `SELECT cards.stock, cart_items.quantity FROM cards
    LEFT JOIN cart_items ON cart_items.card_id = cards.id AND cart_items.user_id = ?
    WHERE cards.id = ?`,
    [res.locals.userId, cardId]
  );
    
  const card = cards[0];

  if (!card) {
    res.status(404).json({ message: "Card not found" });
    return;
  }

  const inCart = card.quantity ?? 0;

  if(inCart + 1 > card.stock) {
    res.status(409).json({ message: `Only ${card.stock} left in stock`});
    return;
  }

  await db.query(
    `INSERT INTO cart_items (user_id, card_id, quantity) VALUES (?, ?, 1)
     ON DUPLICATE KEY UPDATE quantity = quantity + 1`,
    [res.locals.userId, cardId]
  );
  res.status(201).json({ message: "Added to cart" });
});



// PATCH /api/cart/items/3 -> change the quantity
router.patch("/items/:cardId", async (req, res) => {
  const cardId = Number(req.params.cardId);
  const { quantity } = req.body ?? {};

  if (!Number.isInteger(cardId) || !Number.isInteger(quantity) || quantity < 1) {
    res.status(400).json({ message: "Quantity must be 1 or more" });
    return;
  }

  const [items] = await db.query<RowDataPacket[]>(
    `SELECT cards.stock FROM cart_items
     JOIN cards ON cards.id = cart_items.card_id
     WHERE cart_items.user_id = ? AND cart_items.card_id = ?`,
    [res.locals.userId, cardId]
  );
  const item = items[0];

  if (!item) {
    res.status(404).json({ message: "This card is not in your cart" });
    return;
  }

  if (quantity > item.stock) {
    res.status(409).json({ message: `Only ${item.stock} left in stock` });
    return;
  }

  await db.query(
    "UPDATE cart_items SET quantity = ? WHERE user_id = ? AND card_id = ?",
    [quantity, res.locals.userId, cardId]
  );
  res.json({ message: "Quantity updated" });
});



router.delete("/items/:cardId", async (req, res) => {
  const cardId = Number(req.params.cardId);

  if (!Number.isInteger(cardId)) {
    res.status(400).json({ message: "cardId must be a number" });
    return;
  }

  await db.query(
    "DELETE FROM cart_items WHERE user_id = ? AND card_id = ?",
    [res.locals.userId, cardId]
  );
  res.json({ message: "Removed from cart" });

});

export default router;