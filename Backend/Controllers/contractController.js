const Contract = require("../Models/Contract");

exports.getContracts = async (req, res) => {
  const contracts = await Contract.find({ user: req.user.id });
  res.json(contracts);
};

exports.addContract = async (req, res) => {
  const { buyer, crop, qty, price } = req.body;
  const newContract = await Contract.create({ user: req.user.id, buyer, crop, qty, price });
  res.json(newContract);
};
