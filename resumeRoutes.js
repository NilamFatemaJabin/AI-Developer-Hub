const express = require("express");
const router = express.Router();

const {
  createResume,
  getResume,
  updateResume,
} = require("../controllers/resumeController");

const authMiddleware = require("../middleware/authMiddleware");

// Create resume
router.post("/", authMiddleware, createResume);

// Get resume
router.get("/", authMiddleware, getResume);

// Update resume
router.put("/", authMiddleware, updateResume);

module.exports = router;