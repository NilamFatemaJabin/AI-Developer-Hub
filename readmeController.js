const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateReadme = async (req, res) => {
  try {
    const { projectName, description, techStack, features } = req.body;

    if (!projectName || !description) {
      return res.status(400).json({
        message: "Project name and description are required",
      });
    }

    const prompt = `
Create a professional GitHub README.md file for the following project.

Project Name:
${projectName}

Description:
${description}

Technology Stack:
${techStack || "Not provided"}

Features:
${features || "Not provided"}

The README should include:
- Project title
- Project description
- Features
- Technologies used
- Installation steps
- How to run the project
- Usage
- Future improvements
- Author section

Return only the README content in Markdown format.
Do not wrap the response inside a markdown code block.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    res.status(200).json({
      message: "README generated successfully",
      readme: response.text,
    });
  } catch (error) {
    console.error("README generation error:", error.message);

    res.status(500).json({
      message: "Failed to generate README",
    });
  }
};

module.exports = {
  generateReadme,
};