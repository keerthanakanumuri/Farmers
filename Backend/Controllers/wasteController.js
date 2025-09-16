const Waste = require("../Models/Waste");

exports.getWaste = async (req, res) => {
  const waste = await Waste.find({ user: req.user.id });
  res.json(waste);
};

exports.addWaste = async (req, res) => {
  const { name, qty, type, price } = req.body;
  const newWaste = await Waste.create({ user: req.user.id, name, qty, type, price });
  res.json(newWaste);
};
