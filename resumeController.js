const Resume = require("../models/Resume");

// Create resume
const createResume = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      title,
      summary,
      skills,
      education,
      experience,
      projects,
    } = req.body;

    const resume = await Resume.create({
      name,
      email,
      phone,
      title,
      summary,
      skills,
      education,
      experience,
      projects,
      user: req.user.id,
    });

    res.status(201).json({
      message: "Resume created successfully",
      resume,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating resume",
      error: error.message,
    });
  }
};

// Get resume
const getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    res.status(200).json(resume);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching resume",
      error: error.message,
    });
  }
};

// Update resume
const updateResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    Object.assign(resume, req.body);

    await resume.save();

    res.status(200).json({
      message: "Resume updated successfully",
      resume,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating resume",
      error: error.message,
    });
  }
};

module.exports = {
  createResume,
  getResume,
  updateResume,
};