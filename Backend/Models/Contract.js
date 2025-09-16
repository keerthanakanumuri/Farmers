const mongoose = require("mongoose");

const contractSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  buyer: String,
  crop: String,
  qty: Number,
  price: Number,
  status: { type: String, default: "pending" }
}, { timestamps: true });

module.exports = mongoose.model("Contract", contractSchema);
