import "./index.css";
import { useState, useEffect } from "react";
import {
  FileText,
  Folder,
  BookOpen,
  FileDown,
  Globe,
  Link,
  Mail,
  ArrowUpRight,
  Sparkles,
  Send,
  GraduationCap,
  Code2,
  BriefcaseBusiness,
  UserRound,
} from "lucide-react";

const navigation = [
  { id: "about", label: "ABOUT ME.txt", image: "/assets/icons/pixelchar.jpg" },
  { id: "projects", label: "PROJECTS", image: "/assets/icons/projectsicons.jpg" },
  { id: "guestbook", label: "GUESTBOOK", image: "/assets/icons/guestbook.jpg" },
  { id: "resume", label: "RESUME.pdf", image: "/assets/icons/resume.jpg" },
];

const projects = [
  {
    number: "01",
    name: "Fish Rarity System",
    type: "DATABASE PROJECT",
    icon: "🐟",
    image: "/assets/icons/fishrarity.jpg",
    description:
      "An Oracle SQL database that stores fish records and sorts them by rarity, with linked tables and queries to find and compare fish.",
    technologies: ["Oracle SQL", "Database Design"],
    status: "ACADEMIC PROJECT",
    demo: "",
    github: "https://github.com/yourusername/fish-rarity",
  },
  {
    number: "02",
    name: "Student Portal",
    type: "OOP PROJECT",
    icon: "🎓",
    image: "/assets/icons/uniportal.jpg",
    description:
      "A university portal concept with students, teachers, courses and assessments, all linked through object relationships.",
    technologies: ["Java", "OOP"],
    status: "ACADEMIC PROJECT",
    demo: "",
    github: "https://github.com/yourusername/student-portal",
  },
  {
    number: "03",
    name: "Tic Tac Toe",
    type: "JAVA PROJECT",
    icon: "❎",
    image: "/assets/icons/tictac.jpg",
    description:
      "A Tic Tac Toe game with a move history feature and an AI opponent that plays back against you.",
    technologies: ["Java", "Arrays", "Stacks"],
    status: "PERSONAL PROJECT",
    demo: "",
    github: "https://github.com/Eman-allee/TickTacToe",
  },
  {
    number: "04",
    name: "Expense Tracker",
    type: "JAVA PROJECT",
    icon: "💸",
    image: "/assets/icons/expense.jpg",
    description:
      "A simple tracker for income, expenses and budgets, with data saved to a file so it remembers between runs.",
    technologies: ["Java", "File Handling"],
    status: "ACADEMIC PROJECT",
    demo: "",
    github: "https://github.com/yourusername/expense-tracker",
  },
];

function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      {project.demo && (
        <a
          className="pixel-button small"
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          LIVE DEMO
        </a>
      )}
      {project.github && (
        <a
          className="pixel-button small"
          href={project.github}
          target="_blank"
          rel="noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          GITHUB
        </a>
      )}
    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState("about");
  const [visitorName, setVisitorName] = useState("");
  const [visitorMessage, setVisitorMessage] = useState("");
  const [messages, setMessages] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("eman-guestbook")) || [];
    } catch {
      return [];
    }
  });

  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    localStorage.setItem("eman-guestbook", JSON.stringify(messages));
  }, [messages]);

  function addMessage(event) {
    event.preventDefault();

    if (!visitorName.trim() || !visitorMessage.trim()) return;

    const newMessage = {
      id: Date.now(),
      name: visitorName.trim(),
      message: visitorMessage.trim(),
      date: new Date().toLocaleDateString(),
    };

    setMessages((previous) => [newMessage, ...previous]);
    setVisitorName("");
    setVisitorMessage("");
  }

  function renderPage() {
    switch (activePage) {
            case "projects":
        return (
          <section className="page-section">
            <div className="section-heading">
              <span className="eyebrow">MY CREATIVE CORNER</span>
              <h1>PROJECTS<span className="pink-dot">.</span></h1>
              <p>A little collection of things I've been building.</p>
            </div>

            {selectedProject ? (
              <div className="project-detail pixel-panel">
                <button
                  className="back-button"
                  onClick={() => setSelectedProject(null)}
                >
                  ← BACK TO PROJECTS
                </button>
                {selectedProject.image ? (
                  <img
                    className="project-detail-image"
                    src={selectedProject.image}
                    alt={selectedProject.name}
                  />
                ) : (
                  <div className="project-detail-icon">{selectedProject.icon}</div>
                )}
                <span className="eyebrow">{selectedProject.type}</span>
                <h2>{selectedProject.name}</h2>
                <p>{selectedProject.description}</p>
                <h3>TECH STACK</h3>
                <div className="tag-list">
                  {selectedProject.technologies.map((tech) => (
                    <span className="tag" key={tech}>{tech}</span>
                  ))}
                </div>
                <ProjectLinks project={selectedProject} />
              </div>
            ) : (
              <div className="project-grid">
                {projects.map((project) => (
                  <div
                    className="project-card pixel-panel"
                    key={project.number}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") setSelectedProject(project);
                    }}
                  >
                    <div className="project-card-top">
                      <span className="project-number">#{project.number}</span>
                      <ArrowUpRight size={18} />
                    </div>
                    <div className="project-image-frame">
                      {project.image ? (
                        <img src={project.image} alt={project.name} />
                      ) : (
                        <span className="project-icon">{project.icon}</span>
                      )}
                    </div>
                    <span className="eyebrow">{project.type}</span>
                    <h2>{project.name}</h2>
                    <p>{project.description}</p>
                    <div className="tag-list">
                      {project.technologies.map((tech) => (
                        <span className="tag" key={tech}>{tech}</span>
                      ))}
                    </div>
                    <span className="project-status">{project.status}</span>
                    <ProjectLinks project={project} />
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      case "guestbook":
        return (
          <section className="page-section">
            <div className="section-heading">
              <span className="eyebrow">A LITTLE SPACE FOR YOU</span>
              <h1>GUESTBOOK<span className="pink-dot">.</span></h1>
              <p>You've visited my little corner of the internet. Say hello!</p>
            </div>

            <div className="guestbook-layout">
              <form className="pixel-panel guest-form" onSubmit={addMessage}>
                <div className="panel-title">
                  <Sparkles size={17} />
                  <h2>LEAVE A NOTE</h2>
                </div>
                <label htmlFor="visitor-name">YOUR NAME</label>
                <input
                  id="visitor-name"
                  value={visitorName}
                  onChange={(event) => setVisitorName(event.target.value)}
                  placeholder="What should I call you?"
                  maxLength={40}
                  required
                />
                <label htmlFor="visitor-message">YOUR MESSAGE</label>
                <textarea
                  id="visitor-message"
                  value={visitorMessage}
                  onChange={(event) => setVisitorMessage(event.target.value)}
                  placeholder="Write something nice..."
                  rows={5}
                  maxLength={300}
                  required
                />
                <button className="pixel-button submit-button" type="submit">
                  <Send size={16} /> SIGN GUESTBOOK
                </button>
                <p className="form-hint">Your message is saved in this browser for now.</p>
              </form>

              <div className="pixel-panel messages-panel">
                <div className="panel-title">
                  <BookOpen size={17} />
                  <h2>VISITOR NOTES</h2>
                  <span className="message-count">{messages.length}</span>
                </div>
                <div className="messages-list">
                  {messages.length === 0 ? (
                    <div className="empty-messages">
                      <span>💌</span>
                      <h3>It's a little quiet here...</h3>
                      <p>Be the first to leave a message!</p>
                    </div>
                  ) : (
                    messages.map((item) => (
                      <article className="visitor-note" key={item.id}>
                        <div className="note-top">
                          <strong>{item.name}</strong>
                          <span>{item.date}</span>
                        </div>
                        <p>{item.message}</p>
                      </article>
                    ))
                  )}
                </div>
              </div>
            </div>
          </section>
        );

      case "resume":
        return (
          <section className="page-section">
            <div className="section-heading">
              <span className="eyebrow">A QUICK LOOK AT MY JOURNEY</span>
              <h1>MY RESUME<span className="pink-dot">.</span></h1>
              <p>Education, skills and the things I'm learning along the way.</p>
            </div>
            <div className="resume-panel pixel-panel">
              <div className="resume-icon"><FileText size={48} /></div>
              <span className="eyebrow">EMAN ALI · SOFTWARE ENGINEERING</span>
              <h2>My Resume</h2>
              <p>
                The receipts, minus the boring parts: my education, the tech I actually use, the projects I've shipped, and the experience that got me here.
              </p>
              <a className="pixel-button resume-download" href="/resume.pdf" download>
                <FileDown size={17} /> DOWNLOAD RESUME
              </a>
              
            </div>
          </section>
        );

      default:
        return (
          <section className="page-section about-page">
            <div className="welcome-line">
              <span className="eyebrow">WELCOME TO MY LITTLE CORNER</span>
              <span className="online-dot">● ONLINE</span>
            </div>
            <h1 className="main-title">
              HEY, I'M <span>EMAN</span>!
            </h1>
            <p className="main-subtitle">
              Software Engineering student · making games that hit different · pixel art stan
            </p>

            <div className="about-layout">
              <aside className="pixel-panel profile-panel">
                <div className="avatar-frame">
                 <img className="avatar-img" src="/assets/icons/pixelava.jpg" alt="Eman's pixel avatar" />
                  <span className="avatar-sparkle">✦</span>
                </div>
                <h2>EMAN ALI</h2>
                <p className="profile-role">SOFTWARE ENGINEERING STUDENT</p>
                <div className="profile-divider" />
                <p className="profile-location">📍 Islamabad, Pakistan</p>
                <div className="social-links">
                  <a href="https://github.com/Eman-allee" target="_blank" rel="noreferrer" aria-label="GitHub">
                    <Globe size={19} />
                  </a>
                  <a href="https://www.linkedin.com/in/eman-ali-70ba83389/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <Link size={19} />
                  </a>
                  <a href="emanalee18@gmail.com" aria-label="Email">
                    <Mail size={19} />
                  </a>
                </div>
                <span className="profile-caption">✧ nice to meet you! ✧</span>
              </aside>

              <div className="about-content">
                <article className="pixel-panel intro-panel">
                  <div className="panel-title">
                    <Sparkles size={17} />
                    <h2>ABOUT ME</h2>
                  </div>
                  <p>
                  I'm Eman, a Software Engineering student and a fulltime game-dev dreamer. Turning ideas into playable worlds, one bug at a time.
Running media for the ILC Society. Hitting record, editing, and making content that actually slaps. 
Into games, storytelling, pixel art, and anything that makes coding feel like a game. Always building, always learning.
                  </p>
                  <p>
                    I'm learning to become a better developer while exploring
                    AI, software development and the creative side of the
                    digital world.
                  </p>
                </article>

                <div className="info-grid">
                  <article className="pixel-panel info-card">
                    <GraduationCap size={22} />
                    <h3>EDUCATION</h3>
                    <p>BS Software Engineering</p>
                    <span>COMSATS University Islamabad</span>
                  </article>
                  <article className="pixel-panel info-card">
                    <Code2 size={22} />
                    <h3>TECH I'M LEARNING</h3>
                    <p>Java · Python · OOP</p>
                    <span>Data Structures · AI/ML · Game Logic </span>
                  </article>
                  <article className="pixel-panel info-card">
                    <BriefcaseBusiness size={22} />
                    <h3>EXPERIENCE</h3>
                    <p>Media Lead @ ILC Society</p>
                    <span>Video, photography and content.</span>
                  </article>
                  <article className="pixel-panel info-card">
                    <UserRound size={22} />
                    <h3>Quick Facts</h3>
                    <p>Debugging at 3am, unbothered and iconic</p>
                    <span>Curious about ideas and people</span>
                  </article>
                </div>
              </div>
            </div>
          </section>
        );
    }
  }

  return (
    <div className="portfolio-shell">
      <aside className="sidebar">
        <div className="brand">
          <img className="brand-img" src="/assets/icons/pixelchar.jpg" alt="Eman logo" />
          <div>
            <strong>EMAN'S SPACE</strong>
            <small>PERSONAL PORTFOLIO</small>
          </div>
        </div>

        <div className="sidebar-label">NAVIGATION</div>
        <nav className="side-nav">
          {navigation.map((item) => (
  <button
    key={item.id}
    className={`nav-button ${activePage === item.id ? "active" : ""}`}
    onClick={() => {
      setActivePage(item.id);
      setSelectedProject(null);
    }}
  >
    <img className="nav-icon" src={item.image} alt="" />
    <span>{item.label}</span>
    <span className="nav-arrow">›</span>
  </button>
))}
        </nav>

        <div className="sidebar-bottom">
          <div className="pixel-star">✦</div>
          <p>made with curiosity<br />& a little bit of magic</p>
          <span>©2026 EMAN ALI</span>
        </div>
      </aside>

      <main className="main-area">
        <div className="topbar">
          <span>HOME <span className="topbar-slash">/</span> {activePage.toUpperCase()}</span>
          <span className="topbar-status"><span /> SYSTEM READY</span>
        </div>
        {renderPage()}
        <footer className="page-footer">
          <span>✦ THANKS FOR STOPPING BY ✦</span>
          <span>BUILT WITH ♡ BY EMAN</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
