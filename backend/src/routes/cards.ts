import { Router } from "express";
import cardsData from "../data/cardsData.json" with {type: "json"};

// Shape of card
interface Card {
    id: number;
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

const cards: Card[] = cardsData;
const router = Router();

// GET every cards
// GET /api/cards           -> every card
// GET /api/cards?name=mew  -> only matching cards
router.get("/", (req, res) => {
  const name = req.query.name;
  const maxPrice = req.query.maxPrice;
  const minPrice = req.query.minPrice;

  let result = cards; // start with every card

  if (typeof name === "string") {
    const search = name.toLowerCase();
    result = result.filter((c) => c.name.toLowerCase().includes(search));
  }

  if (typeof maxPrice === "string") {
    const max = Number(maxPrice);
    result = result.filter((c) => c.price <= max);
  }

  if (typeof minPrice === "string") {
    const min = Number(minPrice);
    result = result.filter((c) => c.price >= min);
  }

  res.json(result);
});

// GET one card
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    const card = cards.find((c) => c.id === id);

    if (!card) {
        res.status(404).json({ message: "Card not found"});
        return;
    }

    res.json(card)
})

export default router;