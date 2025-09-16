const mongoose = require("mongoose");

const wasteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: String,
  qty: Number,
  type: String,
  price: Number,
}, { timestamps: true });

module.exports = mongoose.model("Waste", wasteSchema);
