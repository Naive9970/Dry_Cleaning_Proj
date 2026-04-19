const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// ✅ Create Order
router.post("/orders", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();

    res.json({ message: "Saved ✅", newOrder });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Get Orders
router.get("/orders", async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

// ✅ Update Status
router.put("/orders/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { returnDocument: "after" } // ✅ fixed
    );

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
module.exports = router;