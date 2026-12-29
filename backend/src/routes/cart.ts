import { Router } from "express";
import type { RowDataPacket } from "mysql2";
import { db } from "../db.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();
router.use(requireAuth); // every cart route needs a logged-in user

// GET /api/cart -> the logged-in user's cart
router.get("/", async (req, res) => {
  const [items] = await db.query<RowDataPacket[]>(
    `SELECT cart_items.quantity, products.id, products.type, products.title, products.name,
            products.description, products.stock, products.price, products.image,
            products.set_name AS 'set', card_details.rarity, card_details.code,
            card_details.card_condition AS 'condition', booster_details.packs
     FROM cart_items
     JOIN products ON products.id = cart_items.product_id
     LEFT JOIN card_details ON card_details.product_id = products.id
     LEFT JOIN booster_details ON booster_details.product_id = products.id
     WHERE cart_items.user_id = ?
     ORDER BY cart_items.id`,
    [res.locals.userId]
  );
  res.json({ items });
});



// POST /api/cart/items -> add a product. quantity is optional, and is 1 if left out
router.post("/items", async (req, res) => {
  const { productId, quantity = 1 } = req.body ?? {};

  if (!Number.isInteger(productId)) {
    res.status(400).json({ message: "productId must be a number" });
    return;
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    res.status(400).json({ message: "Quantity must be 1 or more" });
    return;
  }

  const [products] = await db.query<RowDataPacket[]>(
    `SELECT products.stock, cart_items.quantity FROM products
    LEFT JOIN cart_items ON cart_items.product_id = products.id AND cart_items.user_id = ?
    WHERE products.id = ?`,
    [res.locals.userId, productId]
  );
    
  const product = products[0];

  if (!product) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  const inCart = product.quantity ?? 0;

  if (inCart + quantity > product.stock) {
    res.status(409).json({ message: `Only ${product.stock} left in stock`});
    return;
  }

  await db.query(
    `INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE quantity = quantity + ?`,
    [res.locals.userId, productId, quantity, quantity]
  );
  res.status(201).json({ message: "Added to cart" });
});



// PATCH /api/cart/items/3 -> change the quantity
router.patch("/items/:productId", async (req, res) => {
  const productId = Number(req.params.productId);
  const { quantity } = req.body ?? {};

  if (!Number.isInteger(productId) || !Number.isInteger(quantity) || quantity < 1) {
    res.status(400).json({ message: "Quantity must be 1 or more" });
    return;
  }

  const [items] = await db.query<RowDataPacket[]>(
    `SELECT products.stock FROM cart_items
     JOIN products ON products.id = cart_items.product_id
     WHERE cart_items.user_id = ? AND cart_items.product_id = ?`,
    [res.locals.userId, productId]
  );
  const item = items[0];

  if (!item) {
    res.status(404).json({ message: "This product is not in your cart" });
    return;
  }

  if (quantity > item.stock) {
    res.status(409).json({ message: `Only ${item.stock} left in stock` });
    return;
  }

  await db.query(
    "UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?",
    [quantity, res.locals.userId, productId]
  );
  res.json({ message: "Quantity updated" });
});



router.delete("/items/:productId", async (req, res) => {
  const productId = Number(req.params.productId);

  if (!Number.isInteger(productId)) {
    res.status(400).json({ message: "productId must be a number" });
    return;
  }

  await db.query(
    "DELETE FROM cart_items WHERE user_id = ? AND product_id = ?",
    [res.locals.userId, productId]
  );
  res.json({ message: "Removed from cart" });

});

export default router;