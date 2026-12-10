
import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Database,
  Terminal,
  GraduationCap,
  ExternalLink,
  Sparkles,
  Send,
  Layers,
  Coffee
} from "lucide-react";

import "./App.css";

// BASE URL FOR LOCALHOST AND GITHUB PAGES
const BASE_URL = import.meta.env.BASE_URL;

// PROJECT DETAILS
const projects = [
  {
    number: "01",
    name: "Employee Management System",
    type: "JAVA DEVELOPMENT",
    description:
      "A full-stack employee management application designed to manage employee information through RESTful services, including creating, retrieving, updating and deleting employee records.",
    stack: ["Java", "Spring Boot", "MySQL", "REST API"],
    image: `${BASE_URL}projects/employee-management.png`,
    github: "https://github.com/salonisawant02",
    accent: "violet"
  },
  {
    number: "02",
    name: "Leave Management System",
    type: "BACKEND DEVELOPMENT",
    description:
      "A leave management platform designed to streamline employee leave requests, approval workflows, leave balances and role-based access for employees and administrators.",
    stack: ["Python", "FastAPI", "React", "MySQL"],
    image: `${BASE_URL}projects/leave-management.png`,
    github: "https://github.com/salonisawant02",
    accent: "pink"
  },
  {
    number: "03",
    name: "Feminova",
    subtitle: "A New Era of Women's Health",
    type: "WEB APPLICATION",
    description:
      "A women's health-focused application developed to provide health-related information and tracking features through an interactive web-based experience.",
    stack: ["Python", "Flask", "MySQL", "Chainlit"],
    image: `${BASE_URL}projects/feminova.png`,
    github: "https://github.com/salonisawant02",
    accent: "blue"
  }
];

// SKILLS
const skillGroups = [
  {
    title: "Programming",
    icon: Code2,
    skills: ["Java", "Python", "C++", "JavaScript"]
  },
  {
    title: "Backend Development",
    icon: Terminal,
    skills: ["Spring Boot", "FastAPI", "Flask", "REST APIs"]
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "SQL"]
  },
  {
    title: "Tools & Technologies",
    icon: Layers,
    skills: ["Git", "GitHub", "VS Code", "Eclipse", "Postman"]
  }
];

// NAVIGATION
const navigation = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"]
];

// NAVBAR
function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <a className="brand" href="#home">
        SALONI<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? "nav-links open" : "nav-links"}>
        {navigation.map(([label, link]) => (
          <a
            key={link}
            href={link}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}

        <a
          className="nav-cta"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Let's Talk <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

// HERO SECTION
function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-grid">

        <div className="hero-content">

          <div className="availability">
            <span className="availability-dot" />
            SOFTWARE DEVELOPER
          </div>

          <p className="hero-intro">
            HEY THERE, I'M
          </p>

          <h1>
            SALONI
            <br />
            <span>SAWANT.</span>
          </h1>

          <h2 className="hero-tagline">
            From Code to Creation.
          </h2>

          <div className="hero-actions">
            <a
              href="#projects"
              className="button button-primary"
            >
              Explore My Work <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hero-socials">

            <a
              href="https://www.linkedin.com/in/salonidsawant"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={17} /> LinkedIn
            </a>

            <a
              href="https://github.com/salonisawant02"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> GitHub
            </a>

            <a href="mailto:salonisawant2605@gmail.com">
              <Mail size={17} /> Email
            </a>

          </div>
        </div>

        <div className="hero-visual">

          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />

          <div className="portrait-wrap">
            <img
              src={`${BASE_URL}profile.png`}
              alt="Saloni Sawant"
            />
          </div>

          <div className="portrait-label label-top">
            <Sparkles size={15} />
            Creative Thinker
          </div>

          <div className="portrait-label label-bottom">
            <Coffee size={16} />
            Always Learning
          </div>

        </div>
      </div>

      <div className="hero-bottom">
        <span>MUMBAI, INDIA</span>
        <span>DEVELOPMENT · TECHNOLOGY · INNOVATION</span>
        <a href="#about">SCROLL TO EXPLORE ↓</a>
      </div>
    </section>
  );
}

// COMMON SECTION HEADING
function SectionHeading({ eyebrow, title, highlight }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>
        {title} <span>{highlight}</span>
      </h2>
    </div>
  );
}

// ABOUT SECTION
function About() {
  return (
    <section id="about" className="section about-section">

      <div className="about-layout">

        <div>
          <SectionHeading
            eyebrow="01 — A LITTLE ABOUT ME"
            title="Curious mind."
            highlight="Creative coder."
          />

          <p className="about-copy">
            I believe every great application starts with
            curiosity, a problem to solve and the willingness
            to keep learning.
          </p>
        </div>

        <div className="about-lead">

          <p>
            I'm Saloni Sawant, a B.Tech Data Science graduate
            from Usha Mittal Institute of Technology,
            SNDT Women's University, Mumbai. My interests lie
            in software development, backend engineering,
            database management and building practical
            software applications.
          </p>

          <p>
            Through hands-on projects and professional
            experience, I have explored application development,
            REST APIs and database connectivity. I enjoy
            transforming ideas into functional solutions
            while continuously improving my skills.
          </p>

          <a href="#projects" className="text-link">
            Discover my projects <ArrowRight size={15} />
          </a>

        </div>
      </div>

      <div className="about-stats">

        <div>
          <strong>03</strong>
          <span>Featured Projects</span>
        </div>

        <div>
          <strong>2026</strong>
          <span>Graduation Year</span>
        </div>

        <div>
          <strong>∞</strong>
          <span>Learning Mindset</span>
        </div>

      </div>
    </section>
  );
}

// EXPERIENCE SECTION
function Experience() {
  return (
    <section id="experience" className="section experience-section">

      <SectionHeading
        eyebrow="02 — PROFESSIONAL JOURNEY"
        title="Experience &"
        highlight="Growth."
      />

      <div className="timeline">

        <div className="timeline-item">

          <div className="timeline-marker" />

          <div className="timeline-date">
            Oct 2026 – Dec 2026
          </div>

          <div className="timeline-content">

            <span className="timeline-type">
              PROFESSIONAL EXPERIENCE
            </span>

            <h3>Analyst | Band A4</h3>

            <p className="timeline-company">
              Capgemini Technology Services India Limited
              · Bangalore, India
            </p>

            <p>
              Completed structured technical training in
              Core Java and Java 8 concepts.
            </p>

            <p>
              Gained hands-on exposure to OOP concepts,
              Collections Framework, Exception Handling,
              Lambda Expressions and Stream API.
            </p>

            <p>
              Completed technical assignments and coding
              exercises to strengthen programming and
              problem-solving skills.
            </p>

          </div>
        </div>

        <div className="timeline-item">

          <div className="timeline-marker" />

          <div className="timeline-date">
            Jan 2026 – Feb 2026
          </div>

          <div className="timeline-content">

            <span className="timeline-type">
              INTERNSHIP
            </span>

            <h3>Data Science Intern</h3>

            <p className="timeline-company">
              Khosla Profil PVT. LTD. · Palghar, India
            </p>

            <p>
              Collected, cleaned and maintained business
              and operational datasets using Microsoft Excel.
            </p>

            <p>
              Prepared structured datasets and generated
              reports to support business analysis.
            </p>

            <p>
              Collaborated with cross-functional teams
              to improve manufacturing data accuracy
              and reporting.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}

// SKILLS SECTION
function Skills() {
  return (
    <section id="skills" className="section skills-section">

      <SectionHeading
        eyebrow="03 — MY TOOLKIT"
        title="Skills &"
        highlight="Technologies."
      />

      <p className="section-intro">
        Technologies and tools I have explored through
        learning and hands-on development.
      </p>

      <div className="skills-grid">

        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div className="skill-group" key={group.title}>

              <div className="skill-group-heading">
                <Icon size={22} />
                <h3>{group.title}</h3>
              </div>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

            </div>
          );
        })}

      </div>
    </section>
  );
}

// PROJECTS SECTION
function Projects() {
  return (
    <section id="projects" className="section projects-section">

      <SectionHeading
        eyebrow="04 — SELECTED WORK"
        title="Ideas turned into"
        highlight="Applications."
      />

      <p className="section-intro">
        A collection of projects that reflect my learning,
        technical exploration and interest in building
        useful applications.
      </p>

      <div className="project-list">

        {projects.map((project) => (
          <article
            className={`project-item ${project.accent}`}
            key={project.number}
          >

            <div className="project-image">

              <img
                src={project.image}
                alt={project.name}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <div className="image-placeholder">
                <Code2 size={42} />
                <span>PROJECT {project.number}</span>
              </div>

            </div>

            <div className="project-info">

              <div className="project-meta">
                <span>{project.type}</span>
                <span>{project.number} / 03</span>
              </div>

              <h3>{project.name}</h3>

              {project.subtitle && (
                <p className="project-subtitle">
                  {project.subtitle}
                </p>
              )}

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tags">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                className="project-link"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                View GitHub <ExternalLink size={15} />
              </a>

            </div>
          </article>
        ))}

      </div>
    </section>
  );
}

// EDUCATION SECTION
function Education() {
  return (
    <section id="education" className="section education-section">

      <SectionHeading
        eyebrow="05 — EDUCATION"
        title="The foundation"
        highlight="behind the code."
      />

      <div className="education-card">

        <div className="education-icon">
          <GraduationCap size={32} />
        </div>

        <div className="education-details">

          <span className="education-year">
            2022 – 2026
          </span>

          <h3>Bachelor of Technology</h3>

          <h4>Data Science</h4>

          <p>
            Usha Mittal Institute of Technology
            <br />
            SNDT Women's University, Santacruz, Mumbai
          </p>

        </div>

        <div className="education-badge">
          GRADUATED · 2026
        </div>

      </div>
    </section>
  );
}

// CONTACT SECTION
function Contact() {
  return (
    <section id="contact" className="section contact-section">

      <p className="eyebrow">
        06 — LET'S CONNECT
      </p>

      <h2>
        Have an idea?
        <br />
        <span>Let's create something.</span>
      </h2>

      <p className="contact-intro">
        I'm excited to explore new opportunities,
        collaborate with teams and contribute
        to meaningful software projects.
      </p>

      <a
        className="button button-primary contact-button"
        href="mailto:salonisawant2605@gmail.com"
      >
        Say Hello <Send size={17} />
      </a>

      <div className="contact-links">

        <a href="mailto:salonisawant2605@gmail.com">
          <Mail size={17} /> Email
        </a>

        <a
          href="https://www.linkedin.com/in/salonidsawant"
          target="_blank"
          rel="noreferrer"
        >
          <Linkedin size={17} /> LinkedIn
        </a>

        <a
          href="https://github.com/salonisawant02"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={17} /> GitHub
        </a>

      </div>

      <div className="contact-resume">

        <a
          href={`${BASE_URL}resume.pdf`}
          download="SaloniSawant_Resume.pdf"
          className="contact-resume-btn"
        >
          <Download size={18} />
          Download My CV
          <ArrowUpRight size={16} />
        </a>

      </div>

    </section>
  );
}

// FOOTER
function Footer() {
  return (
    <footer className="footer">

      <a href="#home" className="brand">
        SALONI<span>.</span>
      </a>

      <p>
        Designed & developed with curiosity and code.
      </p>

      <a href="#home">
        BACK TO TOP ↑
      </a>

      <small>
        © 2026 Saloni Sawant. All rights reserved.
      </small>

    </footer>
  );
}

// MAIN APP
export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
