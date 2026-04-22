const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    productsId: Array(String),
  },
  { timestamps: true },
);

module.exports = mongoose.model("Cart", cartSchema);
