
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";

import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  MoveUpRight,
  Brain,
  MessageCircle,
  Users,
  Clock3,
  RefreshCw,
  Target,
  Lightbulb,
  HeartHandshake,
  Layers3,
  Database,
  Monitor,
  Server,
  Wrench,
  Sparkles
} from "lucide-react";

import "./styles.css";

// PERSONAL LINKS
const links = {
  github: "https://github.com/ankitkumar-dev07",
  linkedin: "https://www.linkedin.com/in/ankitkumar-da/",
  email: "mailto:ak7543796@gmail.com"
};

// PROJECTS
const projects = [
  {
    number: "01",
    name: "CodeDock",
    type: "AI-assisted Developer Workspace",
    description:
      "A browser-based coding workspace designed to make development easier. Features project file management, code editing, live preview and AI-assisted coding support.",
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Monaco Editor"
    ],
    github: "https://github.com/ankitkumar-dev07/codedock",
    live: "https://codedock-wxz7.onrender.com",
    accent: "project-ink",
    visual: "CODE / CREATE / REFINE"
  },
  {
    number: "02",
    name: "Finora AI",
    type: "Personal Finance Management",
    description:
      "A personal finance management application designed to track income and expenses, organize budgets and visualize financial activity through analytics.",
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit"
    ],
    github: "https://github.com/ankitkumar-dev07/expense-",
    live: "https://expense-1-lim1.onrender.com",
    accent: "project-rust",
    visual: "MONEY / MADE / CLEAR"
  }
];

// TECHNICAL SKILLS
const technicalSkills = [
  {
    group: "Frontend Development",
    icon: Monitor,
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Responsive Design"
    ]
  },
  {
    group: "Backend Development",
    icon: Server,
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Middleware"
    ]
  },
  {
    group: "Database",
    icon: Database,
    items: [
      "MongoDB",
      "Mongoose",
      "Database Design",
      "CRUD Operations"
    ]
  },
  {
    group: "Tools & Technologies",
    icon: Wrench,
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Thunder Client",
      "Render"
    ]
  }
];

// SOFT SKILLS
const softSkills = [
  {
    icon: Brain,
    title: "Problem Solving",
    description:
      "Breaking complex problems into smaller, manageable solutions."
  },
  {
    icon: MessageCircle,
    title: "Communication",
    description:
      "Expressing ideas clearly and understanding requirements."
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Working with others, sharing ideas and contributing to common goals."
  },
  {
    icon: Clock3,
    title: "Time Management",
    description:
      "Organizing tasks and maintaining focus on priorities and deadlines."
  },
  {
    icon: RefreshCw,
    title: "Adaptability",
    description:
      "Learning new technologies and adjusting to changing requirements."
  },
  {
    icon: Target,
    title: "Attention to Detail",
    description:
      "Focusing on code quality, usability and consistency."
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "Exploring practical and thoughtful approaches to development."
  },
  {
    icon: HeartHandshake,
    title: "Responsibility",
    description:
      "Taking ownership of assigned work and following through on tasks."
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navigation = [
    ["About", "about"],
    ["Projects", "work"],
    ["Technical Skills", "skills"],
    ["Soft Skills", "soft-skills"],
    ["Experience", "experience"],
    ["Contact", "contact"]
  ];

  return (
    <div className="site-shell">

      {/* NAVIGATION */}

      <header className="topbar">

        <a className="wordmark" href="#home" onClick={closeMenu}>
          AK<span>.</span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>

          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}

          <a
            className="nav-resume"
            href={links.email}
          >
            Let's talk <ArrowUpRight size={14} />
          </a>

        </nav>

      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero section-wrap" id="home">

          <div className="hero-copy">

            <motion.div
              className="eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="availability-dot" />
              MERN STACK DEVELOPER
              <span className="eyebrow-line" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
            >
              Building useful
              <br />
              things for the <em>web.</em>
            </motion.h1>

            <motion.p
              className="hero-intro"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
            >
              I'm Ankit Kumar, a BCA student and MERN Stack
              Developer passionate about building modern,
              responsive and practical web applications.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >

              <a className="button button-dark" href="#work">
                Explore my work
                <ArrowDownRight size={16} />
              </a>

              <a
                className="text-link"
                href={links.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub profile
                <ArrowUpRight size={15} />
              </a>

            </motion.div>

          </div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >

            <div className="art-topline">
              <span>INDEPENDENT THINKING</span>
              <span>EST. 2026</span>
            </div>

            <div className="art-monogram">
              A<span>K</span>
            </div>

            <div className="art-caption">
              <span>Curiosity in.</span>
              <span>Good code out.</span>
            </div>

            <div className="art-stamp">
              BUILD
              <br />
              WITH
              <br />
              <i>INTENT</i>
            </div>

            <div className="art-bottomline">
              <span>DESIGN × DEVELOPMENT</span>
              <span>01 / 04</span>
            </div>

          </motion.div>

          <div className="hero-foot">
            <span>BASED IN BIHAR, INDIA</span>

            <a href="#about">
              SCROLL TO DISCOVER
              <ArrowDownRight size={13} />
            </a>
          </div>

        </section>

        {/* ABOUT SECTION */}

        <section className="intro-band" id="about">

          <div className="section-wrap intro-grid">

            <p className="section-kicker">
              01 / ABOUT ME
            </p>

            <div>

              <h2>
                I like making
                <br />
                <em>ideas come to life.</em>
              </h2>

              <p className="body-copy">
                I'm Ankit Kumar, a Bachelor of Computer Applications
                student and MERN Stack Developer from Bihar, India.

                I enjoy developing full-stack web applications,
                solving development challenges and continuously
                improving my technical skills.

                My focus is on writing maintainable code and
                creating useful digital experiences with clean,
                intuitive interfaces.
              </p>

              <a
                className="underlined-link"
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn
                <ArrowUpRight size={15} />
              </a>

            </div>

            <div className="intro-note">

              <span className="note-mark">“</span>

              <p>
                Good software should feel considered,
                from the first click to the smallest detail.
              </p>

            </div>

          </div>

        </section>

        {/* PROJECTS SECTION */}

        <section className="work-section section-wrap" id="work">

          <div className="section-heading">

            <div>
              <p className="section-kicker">
                02 / SELECTED WORK
              </p>

              <h2>
                Things I've <em>built.</em>
              </h2>
            </div>

            <p className="heading-aside">
              Real projects.
              <br />
              Practical development.
            </p>

          </div>

          <div className="project-list">

            {projects.map((project) => (

              <article className="project-row" key={project.number}>

                <div className={`project-visual ${project.accent}`}>

                  <div className="visual-top">
                    <span>AK / PROJECT {project.number}</span>
                    <span>2026</span>
                  </div>

                  <div className="visual-shape">

                    {project.number === "01" ? (
                      <Code2 size={66} strokeWidth={1} />
                    ) : (
                      <div className="finora-mark">
                        <span>f</span>
                        <i>+</i>
                      </div>
                    )}

                  </div>

                  <div className="visual-word">
                    {project.visual}
                  </div>

                  <div className="visual-bottom">
                    <span>SELECTED PROJECT</span>
                    <span>{project.number}</span>
                  </div>

                </div>

                <div className="project-info">

                  <div className="project-meta">
                    <span>{project.number}</span>
                    <span>{project.type}</span>
                  </div>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="tag-list">

                    {project.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}

                  </div>

                  <div className="project-links">

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source code
                      <Github size={15} />
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live preview
                      <MoveUpRight size={15} />
                    </a>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* TECHNICAL SKILLS */}

        <section className="skills-section" id="skills">

          <div className="section-wrap">

            <div className="section-heading light-heading">

              <div>

                <p className="section-kicker">
                  03 / TECHNICAL EXPERTISE
                </p>

                <h2>
                  My technical <em>toolkit.</em>
                </h2>

              </div>

              <p className="heading-aside">
                Technologies and tools
                <br />
                I use to build applications.
              </p>

            </div>

            <div className="skills-grid">

              {technicalSkills.map((skill, index) => {

                const Icon = skill.icon;

                return (

                  <div className="skill-card" key={skill.group}>

                    <span className="skill-index">
                      0{index + 1}
                    </span>

                    <Icon size={24} strokeWidth={1.5} />

                    <h3>{skill.group}</h3>

                    <div className="skill-items">

                      {skill.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}

                    </div>

                  </div>

                );

              })}

            </div>

          </div>

        </section>

        {/* SOFT SKILLS */}

        <section className="soft-skills-section" id="soft-skills">

          <div className="section-wrap">

            <div className="section-heading">

              <div>

                <p className="section-kicker">
                  04 / PERSONAL STRENGTHS
                </p>

                <h2>
                  Beyond the <em>code.</em>
                </h2>

              </div>

              <p className="heading-aside">
                Good development is not
                <br />
                only about technical skills.
              </p>

            </div>

            <p className="soft-skills-intro">
              I believe that effective collaboration, continuous
              learning and clear communication are important
              parts of building successful software.
            </p>

            <div className="soft-skills-grid">

              {softSkills.map((skill, index) => {

                const Icon = skill.icon;

                return (

                  <motion.article
                    className="soft-skill-card"
                    key={skill.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.05
                    }}
                  >

                    <div className="soft-skill-top">

                      <Icon
                        size={23}
                        strokeWidth={1.5}
                      />

                      <span>
                        0{index + 1}
                      </span>

                    </div>

                    <h3>{skill.title}</h3>

                    <p>{skill.description}</p>

                  </motion.article>

                );

              })}

            </div>

          </div>

        </section>

        {/* EXPERIENCE AND EDUCATION */}

        <section
          className="experience-section section-wrap"
          id="experience"
        >

          <div className="section-heading">

            <div>

              <p className="section-kicker">
                05 / EXPERIENCE & EDUCATION
              </p>

              <h2>
                The path <em>so far.</em>
              </h2>

            </div>

          </div>

          <div className="timeline">

            <div className="timeline-item">

              <div className="timeline-icon">
                <BriefcaseBusiness size={18} />
              </div>

              <div className="timeline-content">

                <div className="timeline-date">
                  SEP 2026 — DEC 2026
                </div>

                <h3>Web Developer Intern</h3>

                <p className="timeline-place">
                  Brandcliqs
                </p>

                <p className="timeline-description">
                  Gained practical experience working on website
                  and web application development, contributing
                  to assigned development tasks and collaborating
                  on product-related work.
                </p>

              </div>

              <span className="timeline-type">
                EXPERIENCE
              </span>

            </div>

            <div className="timeline-item">

              <div className="timeline-icon">
                <GraduationCap size={19} />
              </div>

              <div className="timeline-content">

                <div className="timeline-date">
                  EXPECTED 2028
                </div>

                <h3>
                  Bachelor of Computer Applications
                </h3>

                <p className="timeline-place">
                  Indian Institute of Business Management,
                  Patna · AKU
                </p>

                <p className="timeline-description">
                  Developing a strong foundation in computer
                  applications, programming and software
                  development concepts.
                </p>

              </div>

              <span className="timeline-type">
                EDUCATION
              </span>

            </div>

          </div>

        </section>

        {/* CONTACT */}

        <section className="contact-section" id="contact">

          <div className="section-wrap contact-inner">

            <p className="section-kicker">
              06 / GET IN TOUCH
            </p>

            <h2>
              Let's make something
              <br />
              <em>worth using.</em>
            </h2>

            <a
              className="contact-email"
              href={links.email}
            >
              Get in touch via email
              <ArrowUpRight size={19} />
            </a>

            <div className="contact-bottom">

              <p>
                Open to meaningful conversations,
                collaborations and developer opportunities.
              </p>

              <div className="social-links">

                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github />
                </a>

                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin />
                </a>

                <a
                  href={links.email}
                  aria-label="Email"
                >
                  <Mail />
                </a>

              </div>

            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer section-wrap">

        <a className="wordmark" href="#home">
          AK<span>.</span>
        </a>

        <span>
          DESIGNED & BUILT BY ANKIT KUMAR
        </span>

        <span>
          © {new Date().getFullYear()}
        </span>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>

      </footer>

    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
