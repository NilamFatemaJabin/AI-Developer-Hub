const express = require("express");

const {
  generateReadme,
} = require("../controllers/readmeController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/generate", authMiddleware, generateReadme);

module.exports = router;