import express from "express";
import Order from "../models/Order.js";

const router = express.Router();

// POST /api/orders
router.post("/", async (req, res) => {
  try {
    const { userId, items, totalAmount } = req.body;

    if (!userId || !items || items.length === 0) {
      return res.status(400).json({ message: "Invalid order data" });
    }

    const order = new Order({
      userId,
      items,
      totalAmount,
      status: "placed",
      createdAt: new Date(),
    });

    await order.save();

    res.json({ success: true });
  } catch (err) {
    console.error("Order error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
