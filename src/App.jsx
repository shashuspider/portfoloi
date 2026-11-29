import { useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import profilePhoto from './assets/profile.jpeg'
import rcCarPhoto from './assets/rc-car.jpg'
import wateringPhoto from './assets/plant-watering.webp'
import hackathonPhoto from './assets/smart-india-hackathon.jpg'

const projects = [
  {
    title: 'RC Car with ESP Board',
    category: 'Robotics',
    description: 'A remotely controlled car project built around an ESP board for wireless control and responsive movement.',
    tags: ['ESP Board', 'IoT', 'Embedded Systems'],
    accent: 'violet',
    image: rcCarPhoto,
  },
  {
    title: 'Automatic Plant Watering',
    category: 'Automation',
    description: 'An automatic watering system for plants that helps monitor and deliver water efficiently.',
    tags: ['Sensors', 'Automation', 'ESP'],
    accent: 'coral',
    image: wateringPhoto,
  },
  {
    title: 'Smart India Hackathon',
    category: 'Hackathon',
    description: 'Participated in the Smart India Hackathon, collaborating on a practical technology solution.',
    tags: ['Teamwork', 'Problem Solving', 'Innovation'],
    accent: 'blue',
    image: hackathonPhoto,
  },
]

const skills = [
  { name: 'Node.js', icon: 'Nd' },
  { name: 'JavaScript', icon: 'JS' },
  { name: 'Python', icon: 'Py' },
  { name: 'MongoDB', icon: 'Mo' },
  { name: 'HTML', icon: 'Ht' },
  { name: 'AutoCAD', levelLabel: 'Beginner', icon: 'Ac' },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />
    </svg>
  )
}

function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/" onClick={() => setMenuOpen(false)} aria-label="Shashvatraam G home">
          <span className="brand-mark">A</span>
          <span>Shashvatraam G</span>
        </NavLink>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/projects" onClick={() => setMenuOpen(false)}>Projects</NavLink>
          <NavLink to="/skills" onClick={() => setMenuOpen(false)}>Skills</NavLink>
          <NavLink to="/achievements" onClick={() => setMenuOpen(false)}>Achievements</NavLink>
        </nav>

        <NavLink className="contact-button" to="/about#contact">Let&apos;s talk <ArrowIcon /></NavLink>
      </header>

      <main>{children}</main>

      <footer>
        <NavLink className="brand footer-brand" to="/">
          <span className="brand-mark">A</span>
          <span>shashvatraam G</span>
        </NavLink>
        <p>Building thoughtful digital experiences.</p>
        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:shashvatraam@gmail.com">Email</a>
        </div>
      </footer>
    </div>
  )
}

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <h1>Creating digital experiences that <em>matter.</em></h1>
          <p className="hero-lead">
            I&apos;m Shashvatraam, a first-year Mechanical Engineering student at Anna University
            who enjoys building practical projects and exploring PCs and cars.
          </p>
          <div className="hero-actions">
            <NavLink className="primary-button" to="/projects">Explore my work <ArrowIcon /></NavLink>
            <NavLink className="text-button" to="/about">More about me <ArrowIcon /></NavLink>
          </div>
        </div>

        <div className="portrait-wrap" aria-label="Abstract portrait illustration">
          <div className="portrait-backdrop" />
          <img
            src={profilePhoto}
            alt="Shashvatraam G"
            className="hero-profile-photo"
          />
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Featured projects</h2>
          </div>
          <NavLink className="text-button" to="/projects">View all projects <ArrowIcon /></NavLink>
        </div>
        <ProjectGrid limit={3} />
      </section>
    </>
  )
}

function ProjectGrid({ limit }) {
  return (
    <div className="project-grid">
      {projects.slice(0, limit).map((project, index) => (
        <article className="project-card" key={project.title}>
          <div className={`project-preview ${project.accent}`}>
            <img
              src={project.image}
              alt={project.title}
              className="project-preview-image"
            />
            <span className="project-number">0{index + 1}</span>
          </div>
          <p className="project-category">{project.category}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="tag-list">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </article>
      ))}
    </div>
  )
}

function About() {
  return (
    <section className="page-section about-page">
      <div className="page-heading">
        <p className="eyebrow">About me</p>
        <h1>Curious mind.<br /><em>Thoughtful maker.</em></h1>
      </div>
      <div className="about-grid">
        <div className="about-portrait">
          <img
            src={profilePhoto}
            alt="Shashvatraam G"
            className="about-profile-photo"
          />
        </div>
        <div className="about-copy">
          <p className="large-copy">
            I&apos;m Shashvatraam G, a curious maker and first-year Mechanical Engineering student.
          </p>
          <p>
            I study Mechanical Engineering at Anna University and enjoy learning how practical
            ideas become working systems. I have a strong curiosity for PCs, cars, electronics,
            coding, and hands-on projects.
          </p>
          <p>
            Phone: <a href="tel:+918925243115">8925243115</a><br />
            Email: <a href="mailto:shashvatraam@gmail.com">shashvatraam@gmail.com</a>
          </p>
          <a className="outline-button" href="/resume.txt" download>
            Download resume <DownloadIcon />
          </a>
        </div>
      </div>

      <div className="about-stats">
        <div><strong>584</strong><span>12th score / 600</span></div>
        <div><strong>562</strong><span>11th score / 600</span></div>
        <div><strong>464</strong><span>10th score / 500</span></div>
      </div>

      <div className="contact-panel" id="contact">
        <div>
          <p className="eyebrow">Start a conversation</p>
          <h2>Have a project in mind?</h2>
        </div>
        <a className="primary-button" href="mailto:shashvatraam@gmail.com">shashvatraam@gmail.com <ArrowIcon /></a>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="page-section">
      <div className="page-heading">
        <p className="eyebrow">Portfolio</p>
        <h1>Projects with purpose<br /><em>&amp; personality.</em></h1>
      </div>
      <ProjectGrid limit={projects.length} />
    </section>
  )
}

function Skills() {
  return (
    <section className="page-section skills-page">
      <div className="page-heading">
        <p className="eyebrow">My expertise</p>
        <h1>Skills that turn ideas<br /><em>into experiences.</em></h1>
      </div>
      <div className="skills-layout">
        <div className="skill-list">
          {skills.map((skill) => (
            <div className="skill-row" key={skill.name}>
              <span className="skill-icon">{skill.icon}</span>
              <div className="skill-detail">
                <div>
                  <strong>{skill.name}</strong>
                  {skill.levelLabel && <span>{skill.levelLabel}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="toolbox">
          <p className="eyebrow">Tools &amp; technologies</p>
          <div className="tool-tags">
            {['CSS', 'JavaScript', 'Python', 'Node.js', 'MongoDB', 'ESP', 'Git'].map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Achievements() {
  const scores = [
    { label: '10th Standard', score: '464', total: '500' },
    { label: '11th Standard', score: '562', total: '600' },
    { label: '12th Standard', score: '584', total: '600' },
  ]

  return (
    <section className="page-section achievements-page">
      <div className="page-heading">
        <p className="eyebrow">Milestones</p>
        <h1>Achievements &amp;<br /><em>recognition.</em></h1>
      </div>

      <div className="achievement-scores">
        {scores.map((item) => (
          <article className="achievement-card" key={item.label}>
            <p className="eyebrow">{item.label}</p>
            <p className="achievement-score">{item.score}<span> / {item.total}</span></p>
          </article>
        ))}
      </div>

      <div className="achievement-honors">
        <h2>Honors</h2>
        <div className="honor-list">
          <p>Centum in Computer Science in 11th grade</p>
          <p>Secured third place in school</p>
          <p>Class first in Computer Science</p>
          <p>Class first in Chemistry</p>
          <p>Class first in Physics</p>
        </div>
      </div>

      <p className="achievement-note">More achievements are coming...</p>
    </section>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
