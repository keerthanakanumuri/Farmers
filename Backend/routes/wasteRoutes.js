const express = require("express");
const { getWaste, addWaste } = require("../Controllers/wasteController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getWaste);
router.post("/", protect, addWaste);

module.exports = router;
