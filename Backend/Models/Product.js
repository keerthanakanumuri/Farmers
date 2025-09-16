const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  price: Number,
  quantity: Number,
  quality: String,
  desc: String,
  image: String
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
