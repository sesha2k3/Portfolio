import { useEffect, useState } from 'react'
// import profile from './assets/profile-placeholder.svg'
import profile from "./assets/profile.png"
import './App.css'

const skills = {
  'Frontend development': ['React.js', 'Next.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Ant Design'],
  'Backend development': ['Node.js', 'Express.js', 'PHP', 'REST APIs'],
  'Database management': ['MySQL', 'PostgreSQL'],
  'Cloud & deployment': ['AWS EC2', 'Git', 'GitHub'],
  'Tools & technologies': ['Postman', 'VS Code', 'XAMPP', 'phpMyAdmin'],
}

const roles = [
  { title: 'Full Stack Developer', company: 'Ambrosys Company', date: 'May 2025 — Present', details: ['Develop and maintain web application features using React.js, PHP and MySQL.', 'Build responsive interfaces and connect frontend experiences to backend functionality.', 'Support database operations, testing, debugging and application maintenance.'] },
  { title: 'Full Stack Developer Intern', company: 'Ambrosys Company', date: 'February 2025 — April 2025', details: ['Contributed to frontend and backend development using React.js and PHP.', 'Worked with MySQL databases and API integrations.', 'Participated in application testing and debugging.'] },
  { title: 'Frontend Developer Intern', company: 'Madtricks AI Solutions', date: 'May 2024', details: ['Developed responsive interfaces with React.js, HTML, CSS and Bootstrap.', 'Improved UI layouts and fixed frontend issues.'] },
]

const projects = [
  { number: '01', name: 'Real Estate Management System', type: 'Full stack · Featured project', description: 'A live real estate management application built with a modern frontend and backend architecture.', contribution: 'Developed frontend interfaces and backend APIs, integrated PostgreSQL, worked across the application, and handled deployment on AWS EC2.', stack: ['React.js', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS EC2'], featured: true },
  { number: '02', name: 'Tamil Nadu Warehouse Corporation', type: 'Application maintenance', description: 'Supported maintenance and enhancements for an existing web application.', contribution: 'Worked on React.js components, supported PHP backend functionality, and assisted with application improvements.', stack: ['React.js', 'PHP', 'phpMyAdmin'] },
  { number: '03', name: 'HR Document Upload System', type: 'Web application', description: 'A web-based system for uploading and managing HR-related documents.', contribution: 'Developed frontend functionality, worked on PHP backend integration, and handled MySQL database operations.', stack: ['React.js', 'PHP', 'MySQL'] },
  { number: '04', name: 'IT Support Ticketing Tool', type: 'Web application', description: 'A web-based application for managing IT support tickets.', contribution: 'Worked on frontend components, integrated backend functionality, and supported database operations and testing.', stack: ['React.js', 'PHP', 'MySQL'] },
]

const links = {
  github: 'https://github.com/sesha2k3',
  linkedin: 'https://www.linkedin.com/in/shesha-s-722034267/',
  email: '',
}

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>
}

function App() {
  const [theme, setTheme] = useState('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [introActive, setIntroActive] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [contentReady, setContentReady] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [typedText, setTypedText] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'for the web.' : '')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  useEffect(() => {
    if (!introActive) return undefined
    const revealTimer = window.setTimeout(() => setContentReady(true), 4000)
    return () => window.clearTimeout(revealTimer)
  }, [introActive])

  useEffect(() => {
    const targets = document.querySelectorAll('.content-section, .intro-inner, .contact-wrap, .footer')
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    targets.forEach((target) => {
      target.classList.add('reveal-on-scroll')
      observer.observe(target)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const phrases = ['for the web.', 'useful products.', 'with purpose.']
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let phraseIndex = 0
    let position = 0
    let deleting = false
    let pause = 0
    const timer = window.setInterval(() => {
      const phrase = phrases[phraseIndex]
      if (pause > 0) {
        pause -= 1
        return
      }
      if (!deleting) {
        position += 1
        setTypedText(phrase.slice(0, position))
        if (position === phrase.length) pause = 12
        if (position === phrase.length && pause === 0) deleting = true
        else if (position === phrase.length) deleting = true
      } else {
        position -= 1
        setTypedText(phrase.slice(0, position))
        if (position === 0) {
          deleting = false
          phraseIndex = (phraseIndex + 1) % phrases.length
        }
      }
    }, 85)
    return () => window.clearInterval(timer)
  }, [])

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })
  const sendEmail = (event) => {
    event.preventDefault()
    const body = `From: ${form.name} (${form.email})\n\n${form.message}`
    window.location.href = `mailto:?subject=${encodeURIComponent(form.subject || 'Portfolio enquiry')}&body=${encodeURIComponent(body)}`
  }
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
  }

  return (
    <div className={contentReady ? 'site-shell' : 'site-shell intro-active'}>
      {introActive && <div className="intro-screen" onAnimationEnd={(event) => { if (event.target === event.currentTarget) setIntroActive(false) }}><img className="intro-portrait" src={profile} alt="" /><div className="intro-copy"><span className="intro-name">SHESHA S</span><span className="intro-role">Full Stack Developer</span></div></div>}
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Shesha S, home"><img src={profile} alt="Profile photo placeholder" /></a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation" onClick={() => setMenuOpen(false)}>
          <a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions"><button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme">{theme === 'dark' ? '☼' : '☾'}</button><a className="nav-cta" href="#contact">Let’s talk <Arrow diagonal /></a></div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> FULL STACK DEVELOPER <span className="eyebrow-line" /> INDIA</div>
            <h1>Hi, I’m <span>Shesha</span><br />I build <br /> <em className="typing-word" aria-label={`I build ${typedText}`}><span aria-hidden="true">{typedText}</span><i aria-hidden="true" /></em></h1>
            <p className="hero-lede">Full Stack Developer with 2 years of experience building thoughtful, responsive applications — from polished interfaces to the APIs and databases behind them.</p>
            <p className="hero-stack">React.js · Node.js · PHP · PostgreSQL · AWS EC2</p>
            <div className="availability-row"><span>↗ Open to relocation anywhere in India</span><span>30-day notice period</span></div>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <Arrow /></a><a className="button button-quiet" href="#contact">Get in touch <Arrow diagonal /></a></div>
            <div className="social-row"><a href={links.github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a></div>
          </div>
          <div className="hero-art" aria-label="Animated code workspace showing frontend, API, and database layers" role="img">
            <div className="scene-glow" />
            <div className="code-window">
              <div className="code-titlebar"><div className="window-dots"><i /><i /><i /></div><span>shesha.dev / portfolio.jsx</span><span className="window-live"><b /> LIVE</span></div>
              <div className="editor-body"><div className="line-numbers">01<br/>02<br/>03<br/>04<br/>05<br/>06<br/>07<br/>08<br/>09</div><div className="code-sample"><div><i>const</i> <b>developer</b> = {'{'}</div><div className="indent"><i>name</i>: <strong>"Shesha S"</strong>,</div><div className="indent"><i>role</i>: <strong>"Full Stack Developer"</strong>,</div><div className="indent"><i>frontend</i>: [<strong>"React"</strong>, <strong>"Next.js"</strong>],</div><div className="indent"><i>backend</i>: [<strong>"Node.js"</strong>, <strong>"PHP"</strong>],</div><div className="indent"><i>database</i>: <strong>"PostgreSQL"</strong>,</div><div className="indent"><i>deploy</i>: <strong>"AWS EC2"</strong></div><div>{'}'}</div><div className="code-cursor-line"><span className="typing-cursor" /></div></div></div>
              <div className="editor-status"><span>⌁ main</span><span>JavaScript · UTF-8</span><span>● All systems ready</span></div>
            </div>
            <div className="float-card api-card"><span className="mini-icon">↗</span><div><b>API connected</b><small>REST · PHP · Node</small></div><span className="live-dot" /></div>
            <div className="float-card db-card"><span className="mini-icon">▤</span><div><b>Data layer</b><small>PostgreSQL · MySQL</small></div></div>
            <div className="scene-index">BUILDING<br /><b>END TO END</b></div>
            <div className="scene-spark">✳</div>
            <div className="scene-cube" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
          </div>
          <div className="hero-bottom"><span>01 / 05</span><span className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></span><span>PORTFOLIO · 2026</span></div>
        </section>

        <section className="intro-band"><div className="section-wrap intro-inner"><span className="section-index">A LITTLE ABOUT ME</span><p>I enjoy turning ideas into <span>useful digital experiences</span> — bringing together responsive UI, reliable backend systems, and careful database work.</p><a href="#about" aria-label="Read about me"><Arrow diagonal /></a></div></section>

        <section className="section-wrap content-section about-section" id="about">
          <div className="section-heading"><span className="section-index">01 — ABOUT</span><h2>Building across<br />the <em>stack.</em></h2></div>
          <div className="about-content"><p className="about-lede">I’m a Full Stack Developer with hands-on experience delivering web applications from the first responsive view to deployment.</p><p>Over the past two years, I’ve worked across frontend and backend development, REST API integration, database management, application maintenance and debugging. I enjoy making interfaces clear and comfortable to use, while keeping the systems behind them practical and dependable.</p><p>My experience includes deploying applications on AWS EC2 and working with teams to test, improve and maintain software in active use.</p><div className="about-facts"><div><strong>02<span>+</span></strong><small>YEARS BUILDING</small></div><div><strong>FE<span>↔</span>BE</strong><small>FULL STACK WORK</small></div><div><strong>IN</strong><small>BASED IN INDIA</small></div></div></div>
        </section>

        <section className="skills-section" id="skills"><div className="section-wrap content-section"><div className="section-heading"><span className="section-index">02 — TOOLKIT</span><h2>Tools of the<br /><em>trade.</em></h2></div><div className="skill-grid">{Object.entries(skills).map(([category, items], index) => <article className="skill-card" key={category}><div className="skill-card-top"><span>0{index + 1}</span><span className="skill-symbol">{['◈', '⌘', '▤', '↗', '⌁'][index]}</span></div><h3>{category}</h3><div className="tag-list">{items.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div></article>)}</div></div></section>

        <section className="section-wrap content-section experience-section" id="experience"><div className="section-heading"><span className="section-index">03 — EXPERIENCE</span><h2>Where I’ve<br /><em>contributed.</em></h2></div><div className="timeline">{roles.map((role, index) => <article className="timeline-item" key={role.title + role.date}><div className="timeline-marker">0{index + 1}</div><div className="timeline-main"><div className="role-heading"><div><h3>{role.title}</h3><p>{role.company}</p></div><span className="role-date">{role.date}</span></div><ul>{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div></article>)}</div></section>

        <section className="projects-section" id="projects"><div className="section-wrap content-section"><div className="projects-title"><div className="section-heading"><span className="section-index">04 — SELECTED WORK</span><h2>Projects with<br /><em>purpose.</em></h2></div><p>A selection of applications I’ve helped build, improve and bring to life.</p></div><div className="project-grid">{projects.map((project) => <article className={project.featured ? 'project-card project-featured' : 'project-card'} key={project.number}><div className="project-visual"><div className="visual-top"><span>PROJECT / {project.number}</span><span>↗</span></div><div className={`visual-graphic graphic-${project.number}`}><div className="mock-window"><div className="mock-bar"><i /><i /><i /><span>workspace / overview</span></div><div className="mock-content"><div className="mock-side"><b /><b /><b /><b /></div><div className="mock-panel"><span /><span /><div className="mock-panels"><i /><i /><i /></div><div className="mock-lines"><b /><b /><b /></div></div></div></div></div><div className="project-caption"><span>{project.featured ? 'FEATURED CASE' : project.type.toUpperCase()}</span><span>{project.number} / 04</span></div></div><div className="project-info"><div className="project-heading"><h3>{project.name}</h3><span>{project.number}</span></div><p>{project.description}</p><p className="contribution"><b>MY CONTRIBUTION</b><br />{project.contribution}</p><div className="project-footer"><div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>{project.featured && <span className="request-label">Live project · Details on request</span>}</div></div></article>)}</div></div></section>

        <section className="section-wrap content-section education-section" id="education"><div className="section-heading"><span className="section-index">05 — EDUCATION</span><h2>Learning<br /><em>by design.</em></h2></div><div className="education-list"><article><span className="education-years">2023 — 2025</span><div><h3>Master of Computer Applications</h3><p>University of Madras <span>·</span> Chennai</p></div><span className="education-mark">MCA</span></article><article><span className="education-years">2020 — 2023</span><div><h3>Bachelor of Computer Applications</h3><p>Shanmuga Industries Arts and Science College <span>·</span> Thiruvannamalai</p></div><span className="education-mark">83.2%</span></article></div></section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-wrap"><div className="contact-copy"><span className="section-index">06 — CONTACT</span><h2>Have an opportunity<br />or project in <em>mind?</em></h2><p>I’m always interested in connecting with developers, recruiters and teams working on interesting software products.</p><div className="contact-links"><a href={links.github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a><a href="mailto:">Email <Arrow diagonal /></a></div></div><form className="contact-form" onSubmit={sendEmail}><label>Your name<input name="name" value={form.name} onChange={update} required placeholder="Shesha" /></label><label>Email address<input type="email" name="email" value={form.email} onChange={update} required placeholder="Sesha2k3@gmail.com" /></label><label>Subject<input name="subject" value={form.subject} onChange={update} placeholder="Let’s work together" /></label><label>Message<textarea name="message" value={form.message} onChange={update} required rows="3" placeholder="Tell me a little about it…" /></label><button className="button button-primary" type="submit">Open email to send <Arrow diagonal /></button><p className="form-note">Your email app will open with your message ready. Add your email address to enable direct contact.</p></form></div></section>
      </main>

      <footer className="footer section-wrap"><a className="footer-mark" href="#home" aria-label="Back to top"><img src={profile} alt="Profile photo placeholder" /></a><div className="footer-name"><strong>SHESHA S</strong><span>FULL STACK DEVELOPER</span></div><div className="footer-links"><a href={links.github} target="_blank" rel="noreferrer">GitHub</a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:">Email</a></div><span className="copyright">© {new Date().getFullYear()} SHESHA S</span><a className="back-top" href="#home">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
