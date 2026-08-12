const Learning = require("../models/Learning");

// Create a learning topic
const createLearning = async (req, res) => {
  try {
    const { title, description, progress, status } = req.body;

    const learning = await Learning.create({
      title,
      description,
      progress,
      status,
      user: req.user.id,
    });

    res.status(201).json({
      message: "Learning topic created successfully",
      learning,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating learning topic",
      error: error.message,
    });
  }
};

// Get all learning topics
const getLearning = async (req, res) => {
  try {
    const learning = await Learning.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(learning);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching learning topics",
      error: error.message,
    });
  }
};
// Update learning progress
const updateLearning = async (req, res) => {
  try {
    const { progress, status } = req.body;

    const learning = await Learning.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!learning) {
      return res.status(404).json({
        message: "Learning topic not found",
      });
    }

    if (progress !== undefined) {
      learning.progress = progress;
    }

    if (status !== undefined) {
      learning.status = status;
    }

    if (learning.progress === 100) {
      learning.status = "Completed";
    }

    await learning.save();

    res.status(200).json({
      message: "Learning topic updated successfully",
      learning,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating learning topic",
      error: error.message,
    });
  }
};

// Delete a learning topic
const deleteLearning = async (req, res) => {
  try {
    const learning = await Learning.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!learning) {
      return res.status(404).json({
        message: "Learning topic not found",
      });
    }

    res.status(200).json({
      message: "Learning topic deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting learning topic",
      error: error.message,
    });
  }
};

module.exports = {
  createLearning,
  getLearning,
  updateLearning,
  deleteLearning,
};