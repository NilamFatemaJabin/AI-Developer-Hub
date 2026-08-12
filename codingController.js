const CodingQuestion = require("../models/CodingQuestion");

// Create Coding Question
const createQuestion = async (req, res) => {
  try {
    const question = await CodingQuestion.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json({
      message: "Coding question created successfully",
      question,
    });
  } catch (error) {
    console.error("Create question error:", error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// Get All Coding Questions
const getQuestions = async (req, res) => {
  try {
    const questions = await CodingQuestion.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(questions);
  } catch (error) {
    console.error("Get questions error:", error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// Get Single Coding Question
const getQuestionById = async (req, res) => {
  try {
    const question = await CodingQuestion.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!question) {
      return res.status(404).json({
        message: "Coding question not found",
      });
    }

    res.status(200).json(question);
  } catch (error) {
    console.error("Get question error:", error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// Update Coding Question
const updateQuestion = async (req, res) => {
  try {
    const question = await CodingQuestion.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!question) {
      return res.status(404).json({
        message: "Coding question not found",
      });
    }

    res.status(200).json({
      message: "Coding question updated successfully",
      question,
    });
  } catch (error) {
    console.error("Update question error:", error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// Delete Coding Question
const deleteQuestion = async (req, res) => {
  try {
    const question = await CodingQuestion.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!question) {
      return res.status(404).json({
        message: "Coding question not found",
      });
    }

    res.status(200).json({
      message: "Coding question deleted successfully",
    });
  } catch (error) {
    console.error("Delete question error:", error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports = {
  createQuestion,
  getQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
};