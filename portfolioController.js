const Portfolio = require("../models/Portfolio");

// Create Portfolio
const createPortfolio = async (req, res) => {
  try {
    const existingPortfolio = await Portfolio.findOne({
      user: req.user.id,
    });

    if (existingPortfolio) {
      return res.status(400).json({
        message: "Portfolio already exists",
      });
    }

    const portfolio = await Portfolio.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json({
      message: "Portfolio created successfully",
      portfolio,
    });
  } catch (error) {
    console.error("Create portfolio error:", error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// Get Portfolio
const getPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({
      user: req.user.id,
    });

    if (!portfolio) {
      return res.status(404).json({
        message: "Portfolio not found",
      });
    }

    res.status(200).json(portfolio);
  } catch (error) {
    console.error("Get portfolio error:", error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// Update Portfolio
const updatePortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOneAndUpdate(
      { user: req.user.id },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!portfolio) {
      return res.status(404).json({
        message: "Portfolio not found",
      });
    }

    res.status(200).json({
      message: "Portfolio updated successfully",
      portfolio,
    });
  } catch (error) {
    console.error("Update portfolio error:", error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// Delete Portfolio
const deletePortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOneAndDelete({
      user: req.user.id,
    });

    if (!portfolio) {
      return res.status(404).json({
        message: "Portfolio not found",
      });
    }

    res.status(200).json({
      message: "Portfolio deleted successfully",
    });
  } catch (error) {
    console.error("Delete portfolio error:", error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports = {
  createPortfolio,
  getPortfolio,
  updatePortfolio,
  deletePortfolio,
};