const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const portfolioRoutes = require("./routes/portfolioRoutes");
const projectRoutes = require("./routes/projectRoutes");
const readmeRoutes = require("./routes/readmeRoutes");
const codingRoutes = require("./routes/codingRoutes");
const learningRoutes = require("./routes/learningRoutes");
const resumeRoutes = require("./routes/resumeRoutes");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/readme", readmeRoutes);
app.use("/api/coding", codingRoutes);
app.use("/api/learning", learningRoutes);
app.use("/api/resume", resumeRoutes);


app.get("/", (req, res) => {
  res.send("AI Developer Hub API is Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});