const express = require("express");

const {
  createPortfolio,
  getPortfolio,
  updatePortfolio,
  deletePortfolio,
} = require("../controllers/portfolioController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createPortfolio);
router.get("/", authMiddleware, getPortfolio);
router.put("/", authMiddleware, updatePortfolio);
router.delete("/", authMiddleware, deletePortfolio);

module.exports = router;