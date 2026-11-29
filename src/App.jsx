import { useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'

const projects = [
  {
    title: 'Finance Dashboard',
    category: 'Web Application',
    description: 'A modern analytics dashboard for tracking spending, revenue, and investment performance.',
    tags: ['React', 'Chart.js', 'MongoDB'],
    accent: 'violet',
  },
  {
    title: 'Travel Companion',
    category: 'Mobile Experience',
    description: 'A trip planning experience that helps travelers organize itineraries and discover local places.',
    tags: ['React', 'Node.js', 'Maps API'],
    accent: 'coral',
  },
  {
    title: 'Creative Commerce',
    category: 'E-commerce',
    description: 'A polished storefront focused on fast browsing, clear product details, and an effortless checkout.',
    tags: ['Next.js', 'Stripe', 'Prisma'],
    accent: 'blue',
  },
]

const skills = [
  { name: 'React & Next.js', level: 92, icon: 'Re' },
  { name: 'JavaScript / TypeScript', level: 88, icon: 'JS' },
  { name: 'Node.js', level: 82, icon: 'Nd' },
  { name: 'UI & UX Design', level: 78, icon: 'UI' },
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
        <NavLink className="brand" to="/" onClick={() => setMenuOpen(false)} aria-label="Alex Morgan home">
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
          <a href="shashvatraam@gmail.com">Email</a>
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
          <p className="eyebrow"><span /> Available for freelance</p>
          <h1>Creating digital experiences that <em>matter.</em></h1>
          <p className="hero-lead">
            I&apos;m Alex, a full-stack developer and digital designer focused on crafting
            clean, accessible products with personality.
          </p>
          <div className="hero-actions">
            <NavLink className="primary-button" to="/projects">Explore my work <ArrowIcon /></NavLink>
            <NavLink className="text-button" to="/about">More about me <ArrowIcon /></NavLink>
          </div>
        </div>

        <div className="portrait-wrap" aria-label="Abstract portrait illustration">
          <div className="portrait-backdrop" />
          <div className="portrait">
            <span className="portrait-hair" />
            <span className="portrait-face" />
            <span className="portrait-neck" />
            <span className="portrait-shirt" />
          </div>
          <div className="experience-badge">
            <strong>5+</strong>
            <span>Years of<br />experience</span>
          </div>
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
            <div className="browser-window">
              <div className="browser-dots"><i /><i /><i /></div>
              <div className="preview-layout">
                <span />
                <div><i /><i /><i /></div>
              </div>
            </div>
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
          <div className="portrait portrait-small">
            <span className="portrait-hair" />
            <span className="portrait-face" />
            <span className="portrait-neck" />
            <span className="portrait-shirt" />
          </div>
        </div>
        <div className="about-copy">
          <p className="large-copy">
            I design and build digital products that feel as good as they work.
          </p>
          <p>
            Over the past five years, I&apos;ve helped startups and creative teams turn complex ideas
            into simple, meaningful experiences. I enjoy working across the full process—from early
            research and interface design to production-ready code.
          </p>
          <p>
            When I&apos;m away from my desk, you&apos;ll usually find me exploring new places, collecting
            design books, or photographing interesting architecture.
          </p>
          <a className="outline-button" href="/resume.txt" download>
            Download resume <DownloadIcon />
          </a>
        </div>
      </div>

      <div className="about-stats">
        <div><strong>5+</strong><span>Years experience</span></div>
        <div><strong>32</strong><span>Projects delivered</span></div>
        <div><strong>12</strong><span>Happy clients</span></div>
      </div>

      <div className="contact-panel" id="contact">
        <div>
          <p className="eyebrow">Start a conversation</p>
          <h2>Have a project in mind?</h2>
        </div>
        <a className="primary-button" href="mailto:hello@example.com">hello@example.com <ArrowIcon /></a>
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
                <div><strong>{skill.name}</strong><span>{skill.level}%</span></div>
                <div className="skill-track"><span style={{ width: `${skill.level}%` }} /></div>
              </div>
            </div>
          ))}
        </div>
        <div className="toolbox">
          <p className="eyebrow">Tools &amp; technologies</p>
          <div className="tool-tags">
            {['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js',
              'Express', 'MongoDB', 'PostgreSQL', 'Git', 'Figma'].map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </div>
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
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
