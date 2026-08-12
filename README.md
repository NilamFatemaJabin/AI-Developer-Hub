🤖 AI Developer Hub

AI Developer Hub is a full-stack web application designed to help developers manage their development journey from one place.

It provides tools for building a developer portfolio, managing projects, generating README content, practicing coding questions, tracking learning progress, connecting GitHub repositories, and managing resume information.

✨ Features

👤 Developer Portfolio

- Create and manage a professional developer portfolio
- Add personal information, skills, education, experience, GitHub, LinkedIn, and website details

📁 Project Management

- Add projects
- Store project descriptions and technology stacks
- Add GitHub and live project links
- Edit and delete projects

📝 README Generator

- Generate README content for projects
- Store and manage README information

💻 Coding Practice

- Add coding questions
- Categorize questions by topic
- Set difficulty levels
- Add solutions and notes
- Track status as Pending, Solved, or Revision

📚 Learning Tracker

- Add learning topics
- Add descriptions
- Track progress
- Mark topics as Not Started, In Progress, or Completed
- Update and delete learning records

🐙 GitHub Integration

- Connect a GitHub username
- Display GitHub repositories in the developer dashboard

📄 Resume Management

- Store resume information
- Manage summary, skills, education, experience, and projects

🔐 Authentication

- User registration and login
- Password encryption
- JWT-based authentication
- Protected API routes

🛠️ Technologies Used

Frontend

- React
- Vite
- JavaScript
- HTML
- CSS

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

Development Tools

- Visual Studio Code
- Postman
- MongoDB
- GitHub

📂 Project Structure

AI-Developer-Hub/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── package.json
│   └── server.js
│
└── README.md

⚙️ Installation

1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL
cd AI-Developer-Hub

2. Install frontend dependencies

cd client
npm install

3. Install backend dependencies

Open another terminal:

cd server
npm install

4. Configure environment variables

Create a ".env" file inside the "server" folder.

Add your own environment variables, for example:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000

Never upload your ".env" file to GitHub.

▶️ Running the Application

Start the backend

Inside the "server" folder:

npm start

The backend runs on:

http://localhost:5000

Start the frontend

Inside the "client" folder:

npm run dev

The frontend runs on:

http://localhost:5173

🔒 Security

Sensitive information such as database credentials and JWT secrets are stored in environment variables and should not be committed to GitHub.

The project uses ".gitignore" to prevent sensitive and unnecessary files such as ".env" and "node_modules" from being uploaded.

🚀 Future Improvements

- AI-powered code assistance
- AI-generated project README files
- Resume PDF generation
- Advanced coding practice and scoring
- Learning analytics and progress charts
- GitHub activity analytics
- Developer dashboard improvements
- Deployment and cloud database integration

👩‍💻 Author

Developed as a full-stack developer project to create an all-in-one platform for managing developer portfolios, projects, learning, coding practice, GitHub information, and resumes.
