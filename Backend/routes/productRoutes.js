const express = require("express");
const { getProducts, addProduct, deleteProduct } = require("../Controllers/productController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getProducts);
router.post("/", protect, addProduct);
router.delete("/:id", protect, deleteProduct);

module.exports = router;
