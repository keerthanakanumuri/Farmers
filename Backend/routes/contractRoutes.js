

const express = require("express");
const { getContracts, addContract } = require("../Controllers/contractController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getContracts);
router.post("/", protect, addContract);

module.exports = router;
