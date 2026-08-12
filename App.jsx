import { useState,useEffect } from "react";
import Login from "./Login";
import { apiRequest } from "./api";
import "./App.css";

function App() {
  const [user, setUser] = useState(() => {
  const savedUser = localStorage.getItem("user");
  return savedUser ? JSON.parse(savedUser) : null;
});

const [learning, setLearning] = useState([]);
const [showLearning, setShowLearning] = useState(true);
const [projects, setProjects] = useState([]);
const [showProjects, setShowProjects] = useState(false);
const [portfolio, setPortfolio] = useState(null);
const [showPortfolio, setShowPortfolio] = useState(false);
const [readme, setReadme] = useState("");
const [showReadme, setShowReadme] = useState(false);
const [codingQuestions, setCodingQuestions] = useState([]);
const [showCoding, setShowCoding] = useState(false);
const [editingCodingId, setEditingCodingId] = useState(null);
const [showResume, setShowResume] = useState(false);
const [showGithub, setShowGithub] = useState(false);
const [githubRepos, setGithubRepos] = useState([]);
const [resume, setResume] = useState([null]);

useEffect(() => {
  const loadLearning = async () => {
    try {
      const data = await apiRequest("/api/learning");
      setLearning(data);
    } catch (error) {
      console.error(error);
    }
  };

  loadLearning();
}, []);

const loadProjects = async () => {
  try {
    const data = await apiRequest("/api/projects");
    setProjects(data);
    setShowProjects(true);
  } catch (error) {
    alert(error.message);
  }
};
const loadCodingQuestions = async () => {
  try {
    const data = await apiRequest("/api/coding");
    setCodingQuestions(data);
    setShowCoding(true);
  } catch (error) {
    alert(error.message);
  }
};

const loadResume = async () => {
  try {
    const data = await apiRequest("/api/resume");
    setResume(data);
  } catch (error) {
    setResume(null);
  }
};
const loadPortfolio = async () => {
  try {
    const data = await apiRequest("/api/portfolio");
    setPortfolio(data);
    setShowPortfolio(true);
  } catch (error) {
    setShowPortfolio(true);
  }
};

if (!user) {
  return <Login onLogin={setUser} />;
}
  
const loadLearning = async () => {
  try {
    const data = await apiRequest("/api/learning");
    setLearning(data);
    setShowLearning(true);
  } catch (error) {
    console.error(error);
  }
};
  const features = [
    {
      title: "Portfolio",
      description: "Build and manage your developer portfolio.",
      icon: "👨‍💻",
    },
    {
      title: "Projects",
      description: "Store and manage your development projects.",
      icon: "📁",
    },
    {
      title: "README Generator",
      description: "Generate professional README files with AI.",
      icon: "📝",
    },
    {
      title: "Coding Practice",
      description: "Practice coding questions and improve your skills.",
      icon: "💻",
    },
    {
      title: "Learning Tracker",
      description: "Track your learning progress and completed topics.",
      icon: "📚",
    },
    {
      title: "GitHub",
      description: "Connect your GitHub account and repositories.",
      icon: "🐙",
    },
    {
      title: "Resume",
      description: "Create and manage your developer resume.",
      icon: "📄",
    },
  ];

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          <span>⚡</span>
          AI Developer Hub
        </div>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#features">Features</a>
        </nav>
        <button
  className="logout-button"
  onClick={() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }}
>
  Logout
</button>
      </header>

      <main>
        <section className="hero-section" id="dashboard">
          <p className="hero-tag">YOUR DEVELOPER COMMAND CENTER</p>

          <h1>
            Welcome to <span>AI Developer Hub</span>
          </h1>

          <p className="hero-description">
            Build your portfolio, manage projects, practice coding, track
            learning, connect GitHub, and manage your resume — all in one
            platform.
          </p>

          <button className="primary-button">
            Explore Dashboard
          </button>
        </section>

        {showLearning && (
  <section className="learning-section">
    <h2>📚 Learning Tracker</h2>

    <div className="learning-form">
      <input
        type="text"
        placeholder="Learning topic"
        id="learningTitle"
      />

      <input
        type="text"
        placeholder="Description"
        id="learningDescription"
      />

      <button
        onClick={async () => {
          const title = document.getElementById("learningTitle").value;
          const description =
            document.getElementById("learningDescription").value;

          if (!title) {
            alert("Please enter a learning topic");
            return;
          }

          try {
            await apiRequest("/api/learning", {
              method: "POST",
              body: JSON.stringify({
                title,
                description,
                progress: 0,
                status: "Not Started",
              }),
            });

            alert("Learning topic added successfully!");

            document.getElementById("learningTitle").value = "";
            document.getElementById("learningDescription").value = "";

            const updatedData = await apiRequest("/api/learning");
            setLearning(updatedData);
          } catch (error) {
            alert(error.message);
          }
        }}
      >
        Add Learning Topic
      </button>
    </div>

    {learning.length === 0 ? (
      <p>No learning records yet.</p>
    ) : (
      learning.map((item) => (
  <div className="learning-card" key={item._id}>
  <h3>{item.title}</h3>

  <p>{item.description}</p>

  <p>Progress: {item.progress}%</p>

  <p>Status: {item.status}</p>

  <input
    type="number"
    min="0"
    max="100"
    defaultValue={item.progress}
    id={`progress-${item._id}`}
  />

  <button
    onClick={async () => {
      const progress = Number(
        document.getElementById(`progress-${item._id}`).value
      );

      if (progress < 0 || progress > 100) {
        alert("Progress must be between 0 and 100");
        return;
      }

      try {
        await apiRequest(`/api/learning/${item._id}`, {
          method: "PUT",
          body: JSON.stringify({
            progress,
            status:
              progress === 100
                ? "Completed"
                : progress > 0
                ? "In Progress"
                : "Not Started",
          }),
        });

        const updatedData = await apiRequest("/api/learning");
        setLearning(updatedData);

        alert("Progress updated successfully!");
      } catch (error) {
        alert(error.message);
      }
    }}
  >
    Update Progress
  </button>

  <button
    onClick={async () => {
      try {
        await apiRequest(`/api/learning/${item._id}`, {
          method: "DELETE",
        });

        const updatedData = await apiRequest("/api/learning");
        setLearning(updatedData);

        alert("Learning topic deleted successfully!");
      } catch (error) {
        alert(error.message);
      }
    }}
  >
    Delete
  </button>
</div>
))
    )}
  </section>
)}
    {showProjects && (
  <section className="learning-section">
    <h2>🚀 Projects</h2>

    <div className="learning-form">
      <input
        type="text"
        placeholder="Project title"
        id="projectTitle"
      />

      <input
        type="text"
        placeholder="Project description"
        id="projectDescription"
      />

      <input
        type="text"
        placeholder="Tech stack (e.g. React, Node.js, MongoDB)"
        id="projectTechStack"
      />

      <input
        type="text"
        placeholder="GitHub link"
        id="projectGithub"
      />

      <input
        type="text"
        placeholder="Live project link"
        id="projectLive"
      />

      <button
        onClick={async () => {
          const title = document.getElementById("projectTitle").value;
          const description =
            document.getElementById("projectDescription").value;
          const techStack =
            document.getElementById("projectTechStack").value;
          const githubLink =
            document.getElementById("projectGithub").value;
          const liveLink =
            document.getElementById("projectLive").value;

          if (!title || !description) {
            alert("Please enter project title and description");
            return;
          }

          try {
            await apiRequest("/api/projects", {
              method: "POST",
              body: JSON.stringify({
                title,
                description,
                techStack: techStack
                  .split(",")
                  .map((tech) => tech.trim())
                  .filter(Boolean),
                githubLink,
                liveLink,
              }),
            });

            alert("Project added successfully!");

            document.getElementById("projectTitle").value = "";
            document.getElementById("projectDescription").value = "";
            document.getElementById("projectTechStack").value = "";
            document.getElementById("projectGithub").value = "";
            document.getElementById("projectLive").value = "";

            const updatedProjects = await apiRequest("/api/projects");
            setProjects(updatedProjects);
          } catch (error) {
            alert(error.message);
          }
        }}
      >
        Add Project
      </button>
    </div>

    {projects.length === 0 ? (
      <p>No projects added yet.</p>
    ) : (
      projects.map((project) => (
        <div className="learning-card" key={project._id}>
          <h3>{project.title}</h3>

          <p>{project.description}</p>

          <p>
            <strong>Tech Stack:</strong>{" "}
            {project.techStack.join(", ")}
          </p>

          {project.githubLink && (
            <p>
              <a
                href={project.githubLink}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </p>
          )}

          {project.liveLink && (
            <p>
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
              >
                Live Project
              </a>
            </p>
          )}
          <button
      onClick={async () => {
        try {
          await apiRequest(`/api/projects/${project._id}`, {
            method: "DELETE",
          });

          const updatedProjects = await apiRequest("/api/projects");
          setProjects(updatedProjects);

          alert("Project deleted successfully!");
        } catch (error) {
          alert(error.message);
        }
      }}
    >
      Delete
    </button>

    <button
  onClick={async () => {
    const title = prompt("Enter new project title:", project.title);
    if (title === null) return;

    const description = prompt(
      "Enter new project description:",
      project.description
    );
    if (description === null) return;

    const techStack = prompt(
      "Enter tech stack separated by commas:",
      project.techStack.join(", ")
    );
    if (techStack === null) return;

    const githubLink = prompt(
      "Enter GitHub link:",
      project.githubLink
    );
    if (githubLink === null) return;

    const liveLink = prompt(
      "Enter live project link:",
      project.liveLink
    );
    if (liveLink === null) return;

    try {
      await apiRequest(`/api/projects/${project._id}`, {
        method: "PUT",
        body: JSON.stringify({
          title,
          description,
          techStack: techStack
            .split(",")
            .map((tech) => tech.trim())
            .filter(Boolean),
          githubLink,
          liveLink,
        }),
      });

      const updatedProjects = await apiRequest("/api/projects");
      setProjects(updatedProjects);

      alert("Project updated successfully!");
    } catch (error) {
      alert(error.message);
    }
  }}
>
  Edit
</button>
        </div>
      ))
    )}
  </section>
)}

{showPortfolio && (
  <section className="learning-section">
    <h2>👨‍💻 My Portfolio</h2>

    {!portfolio ? (
      <div className="portfolio-form">
        <input
          type="text"
          placeholder="Your name"
          id="portfolioName"
        />

        <input
          type="text"
          placeholder="Professional title"
          id="portfolioTitle"
        />

        <textarea
          placeholder="About you"
          id="portfolioAbout"
        />

        <input
          type="text"
          placeholder="Skills (e.g. Java, React, SQL)"
          id="portfolioSkills"
        />

        <input
          type="text"
          placeholder="Education"
          id="portfolioEducation"
        />

        <textarea
          placeholder="Experience"
          id="portfolioExperience"
        />

        <input
          type="text"
          placeholder="GitHub profile link"
          id="portfolioGithub"
        />

        <input
          type="text"
          placeholder="LinkedIn profile link"
          id="portfolioLinkedin"
        />

        <input
          type="text"
          placeholder="Personal website"
          id="portfolioWebsite"
        />

        <button
          onClick={async () => {
            const name =
              document.getElementById("portfolioName").value;

            const title =
              document.getElementById("portfolioTitle").value;

            const about =
              document.getElementById("portfolioAbout").value;

            const skills =
              document.getElementById("portfolioSkills").value;

            const education =
              document.getElementById("portfolioEducation").value;

            const experience =
              document.getElementById("portfolioExperience").value;

            const github =
              document.getElementById("portfolioGithub").value;

            const linkedin =
              document.getElementById("portfolioLinkedin").value;

            const website =
              document.getElementById("portfolioWebsite").value;

            if (!name) {
              alert("Please enter your name");
              return;
            }

            try {
              const data = await apiRequest("/api/portfolio", {
                method: "POST",
                body: JSON.stringify({
                  name,
                  title,
                  about,
                  skills: skills
                    .split(",")
                    .map((skill) => skill.trim())
                    .filter(Boolean),
                  education,
                  experience,
                  github,
                  linkedin,
                  website,
                }),
              });

              setPortfolio(data.portfolio);
              alert("Portfolio created successfully!");
            } catch (error) {
              alert(error.message);
            }
          }}
        >
          Create Portfolio
        </button>
      </div>
    ) : (
      <div className="learning-card">
        <h3>{portfolio.name}</h3>

        <p>{portfolio.title}</p>

        <p>{portfolio.about}</p>

        <p>
          <strong>Skills:</strong>{" "}
          {portfolio.skills.join(", ")}
        </p>

        <p>
          <strong>Education:</strong>{" "}
          {portfolio.education}
        </p>

        <p>
          <strong>Experience:</strong>{" "}
          {portfolio.experience}
        </p>

        {portfolio.github && (
          <p>
            <a
              href={portfolio.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </p>
        )}

        {portfolio.linkedin && (
          <p>
            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </p>
        )}

        {portfolio.website && (
          <p>
            <a
              href={portfolio.website}
              target="_blank"
              rel="noreferrer"
            >
              Website
            </a>
          </p>
        )}
      </div>
    )}
  </section>
)}
{showReadme && (
  <section className="learning-section">
    <h2>📝 README Generator</h2>

    <div
  className="readme-form"
  style={{
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "100%",
    maxWidth: "700px",
    margin: "20px auto",
  }}
>
      <input
        type="text"
        placeholder="Project name"
        id="readmeProjectName"
      />

      <textarea
        placeholder="Project description"
        id="readmeDescription"
      />
      <textarea
  placeholder="Features (e.g. Portfolio management, Learning Tracker, Project management)"
  id="readmeFeatures"
/>
      <input
        type="text"
        placeholder="Tech stack (e.g. React, Node.js, MongoDB)"
        id="readmeTechStack"
      />

      <button
        onClick={async () => {
          const projectName =
  document.getElementById("readmeProjectName").value;

          const description =
            document.getElementById("readmeDescription").value;

          const techStack =
            document.getElementById("readmeTechStack").value;
            const features =
  document.getElementById("readmeFeatures").value;

          if (!projectName || !description) {
            alert("Please enter project title and description");
            return;
          }

          try {
            const data = await apiRequest("/api/readme/generate", {
              method: "POST",
              body: JSON.stringify({
                projectName,
                description,
                techStack,
                features,
              }),
            });

            setReadme(data.readme || data.content || "");
          } catch (error) {
            alert(error.message);
          }
        }}
      >
        Generate README
      </button>
    </div>

    {readme && (
  <div className="learning-card">
    <h3>Generated README</h3>

    <button
      onClick={() => {
        navigator.clipboard.writeText(readme);
        alert("README copied to clipboard!");
      }}
    >
      Copy README
    </button>

    <pre className="readme-content">
  {readme}
</pre>
  </div>
)}
  </section>
)}
{showGithub && (
  <section className="learning-section">
    <h2>🐙 GitHub Connection</h2>

    <div className="learning-form">
      <input
        type="text"
        placeholder="GitHub Username"
        id="githubUsername"
      />

      <button
        onClick={async () => {
          const username =
            document.getElementById("githubUsername").value.trim();

          if (!username) {
            alert("Please enter your GitHub username");
            return;
          }

          try {
            const response = await fetch(
              `https://api.github.com/users/${username}/repos`
            );

            if (!response.ok) {
              throw new Error("GitHub user not found");
            }

            const repositories = await response.json();

            setGithubRepos(repositories);

          } catch (error) {
            alert(error.message);
          }
        }}
      >
        Connect GitHub
      </button>
    </div>
    {githubRepos.length > 0 && (
  <div className="learning-card">
    <h3>Repositories</h3>

    {githubRepos.map((repo) => (
      <div key={repo.id}>
        <h4>{repo.name}</h4>

        <p>{repo.description || "No description"}</p>

        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
        >
          View on GitHub
        </a>
      </div>
    ))}
  </div>
)}
  </section>
)}
{showResume && (
  <section className="learning-section">
    <h2>📄 My Resume</h2>

    <div className="learning-form">
      <input
        type="text"
        placeholder="Your Name"
        id="resumeName"
      />
      <input
  type="email"
  placeholder="Email"
  id="resumeEmail"
/>

<input
  type="text"
  placeholder="Phone"
  id="resumePhone"
/>

      <input
        type="text"
        placeholder="Professional Title"
        id="resumeTitle"
      />

      <textarea
        placeholder="Professional Summary"
        id="resumeSummary"
      />

      <input
        type="text"
        placeholder="Skills (e.g. Java, React, SQL)"
        id="resumeSkills"
      />

      <textarea
        placeholder="Education"
        id="resumeEducation"
      />

      <textarea
        placeholder="Experience"
        id="resumeExperience"
      />

      <textarea
        placeholder="Projects"
        id="resumeProjects"
      />

      <button
        onClick={async () => {
  const name =
    document.getElementById("resumeName").value;

  const email =
    document.getElementById("resumeEmail").value;

  const phone =
    document.getElementById("resumePhone").value;

  const title =
    document.getElementById("resumeTitle").value;

  const summary =
    document.getElementById("resumeSummary").value;

  const skills =
    document.getElementById("resumeSkills").value;

  const education =
    document.getElementById("resumeEducation").value;

  const experience =
    document.getElementById("resumeExperience").value;

  const projects =
    document.getElementById("resumeProjects").value;

  if (!name) {
    alert("Please enter your name");
    return;
  }

  try {
    const data = await apiRequest("/api/resume", {
      method: "POST",
      body: JSON.stringify({
        name,
        email,
        phone,
        title,
        summary,
        skills: skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
        education,
        experience,
        projects,
      }),
    });

    setResume(data.resume);
alert("Resume created successfully!");

  } catch (error) {
    alert(error.message);
  }
}}
      >
        Create Resume
      </button>
    </div>
    {resume && (
  <div className="learning-card">
    <h3>{resume.name}</h3>

    {resume.title && <p>{resume.title}</p>}

    {resume.email && (
      <p>
        <strong>Email:</strong> {resume.email}
      </p>
    )}

    {resume.phone && (
      <p>
        <strong>Phone:</strong> {resume.phone}
      </p>
    )}

    {resume.summary && (
      <p>
        <strong>Summary:</strong> {resume.summary}
      </p>
    )}

    {resume.skills?.length > 0 && (
      <p>
        <strong>Skills:</strong> {resume.skills.join(", ")}
      </p>
    )}

    {resume.education && (
      <p>
        <strong>Education:</strong> {resume.education}
      </p>
    )}

    {resume.experience && (
      <p>
        <strong>Experience:</strong> {resume.experience}
      </p>
    )}

    {resume.projects && (
      <p>
        <strong>Projects:</strong> {resume.projects}
      </p>
    )}
  </div>
)}
  </section>
)}
{showCoding && (
  <section className="learning-section">
    <h2>💻 Coding Practice</h2>

    <div className="learning-form">
      <textarea
        placeholder="Coding question"
        id="codingQuestion"
      />

      <input
        type="text"
        placeholder="Topic (e.g. Java, SQL, JavaScript)"
        id="codingTopic"
      />

      <select id="codingDifficulty">
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>

      <textarea
        placeholder="Solution"
        id="codingSolution"
      />

      <select id="codingStatus">
        <option value="Pending">Pending</option>
        <option value="Solved">Solved</option>
        <option value="Revision">Revision</option>
      </select>

      <textarea
        placeholder="Notes"
        id="codingNotes"
      />

      <button
        onClick={async () => {
          const question =
            document.getElementById("codingQuestion").value;

          const topic =
            document.getElementById("codingTopic").value;

          const difficulty =
            document.getElementById("codingDifficulty").value;

          const solution =
            document.getElementById("codingSolution").value;

          const status =
            document.getElementById("codingStatus").value;

          const notes =
            document.getElementById("codingNotes").value;

          if (!question || !topic) {
            alert("Please enter the question and topic");
            return;
          }

          try {
  if (editingCodingId) {
    await apiRequest(`/api/coding/${editingCodingId}`, {
      method: "PUT",
      body: JSON.stringify({
        question,
        topic,
        difficulty,
        solution,
        status,
        notes,
      }),
    });

    setEditingCodingId(null);
    alert("Coding question updated successfully!");
  } else {
    await apiRequest("/api/coding", {
      method: "POST",
      body: JSON.stringify({
        question,
        topic,
        difficulty,
        solution,
        status,
        notes,
      }),
    });

    alert("Coding question added successfully!");
  }

  const updatedQuestions = await apiRequest("/api/coding");
  setCodingQuestions(updatedQuestions);

            document.getElementById("codingQuestion").value = "";
            document.getElementById("codingTopic").value = "";
            document.getElementById("codingDifficulty").value = "Easy";
            document.getElementById("codingSolution").value = "";
            document.getElementById("codingStatus").value = "Pending";
            document.getElementById("codingNotes").value = "";

            alert("Coding question added successfully!");
          } catch (error) {
            alert(error.message);
          }
        }}
      >
         {editingCodingId ? "Update Coding Question" : "Add Coding Question"}
         </button>
    </div>

    {codingQuestions.length === 0 ? (
      <p>No coding questions yet.</p>
    ) : (
      codingQuestions.map((item) => (
        <div className="learning-card" key={item._id}>
          <h3>{item.question}</h3>

          <p>
            <strong>Topic:</strong> {item.topic}
          </p>

          <p>
            <strong>Difficulty:</strong> {item.difficulty}
          </p>

          <p>
            <strong>Status:</strong> {item.status}
          </p>

          {item.solution && (
            <p>
              <strong>Solution:</strong> {item.solution}
            </p>
          )}

          {item.notes && (
            <p>
              <strong>Notes:</strong> {item.notes}
            </p>
          )}
          <button
  onClick={() => {
    setEditingCodingId(item._id);

    document.getElementById("codingQuestion").value = item.question;
    document.getElementById("codingTopic").value = item.topic;
    document.getElementById("codingDifficulty").value = item.difficulty;
    document.getElementById("codingSolution").value = item.solution || "";
    document.getElementById("codingStatus").value = item.status;
    document.getElementById("codingNotes").value = item.notes || "";
  }}
>
  Edit
</button>
          <button
            onClick={async () => {
              try {
                await apiRequest(`/api/coding/${item._id}`, {
                  method: "DELETE",
                });

                const updatedQuestions =
                  await apiRequest("/api/coding");

                setCodingQuestions(updatedQuestions);

                alert("Coding question deleted successfully!");
              } catch (error) {
                alert(error.message);
              }
            }}
          >
            Delete
          </button>
        </div>
      ))
    )}
  </section>
)}
        <section className="features-section" id="features">
          <div className="section-heading">
            <p>DEVELOPER TOOLS</p>
            <h2>Everything you need in one place</h2>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <div className="feature-card" key={feature.title}>
                <div className="feature-icon">{feature.icon}</div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <button
  className="card-button"
  onClick={
    feature.title === "Learning Tracker"
      ? loadLearning
      : feature.title === "Portfolio"
  ? loadPortfolio
  : feature.title === "README Generator"
? () => setShowReadme(true)
: feature.title === "Coding Practice"
? loadCodingQuestions
: feature.title === "GitHub"
? () => setShowGithub(true)
: feature.title === "Resume"
? async () => {
 setShowResume(true);
await loadResume();
}
: undefined
  }
>
  Open →
</button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 AI Developer Hub</p>
      </footer>
    </div>
  );
}

export default App;