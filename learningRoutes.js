const express = require("express");
const router = express.Router();

const {
  createLearning,
  getLearning,
  updateLearning,
  deleteLearning,
} = require("../controllers/learningController");

const authMiddleware = require("../middleware/authMiddleware");

// Create a learning topic
router.post("/", authMiddleware, createLearning);

// Get all learning topics
router.get("/", authMiddleware, getLearning);

// Update a learning topic
router.put("/:id", authMiddleware, updateLearning);

// Delete a learning topic
router.delete("/:id", authMiddleware, deleteLearning);

module.exports = router;