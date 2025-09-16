const Product = require("../Models/Product");

exports.getProducts = async (req, res) => {
  const products = await Product.find({ user: req.user.id });
  res.json(products);
};

exports.addProduct = async (req, res) => {
  const { title, price, quantity, quality, desc } = req.body;
  const newProduct = await Product.create({
    user: req.user.id, title, price, quantity, quality, desc
  });
  res.json(newProduct);
};

exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};

