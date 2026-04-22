const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
    },
    items: {
      type: Array(any),
      required: true,
    },
    status: Number,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
