const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true },
    customerName: { type: String, required: true },
    phone: { type: String, required: true },

    items: [
      {
        garment: String,
        quantity: Number,
        price: Number,
      },
    ],

    total: { type: Number, required: true },

    status: {
      type: String,
      enum: ["Pending", "Processing", "Ready", "Delivered"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);