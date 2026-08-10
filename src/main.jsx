import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import SpotlightCard from './components/SpotlightCard'
import BlurText from './components/BlurText'
import './styles.css'

const projects = [
  { number: '01', title: 'Luma Finance', type: 'Fintech / Product design', year: '2024', className: 'luma', accent: 'Money, made clear.' },
  { number: '02', title: 'Arc Journal', type: 'Editorial / Web experience', year: '2023', className: 'arc', accent: 'Ideas in motion.' },
  { number: '03', title: 'Mori Studio', type: 'Brand / E-commerce', year: '2023', className: 'mori', accent: 'Made with intention.' },
]

function Arrow({ diagonal = false }) {
  return <span className={diagonal ? 'arrow diagonal' : 'arrow'}>↗</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(null)

  useEffect(() => {
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible')
    }), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el))
    return () => reveal.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <nav className="nav shell">
        <a className="logo" href="#top" onClick={closeMenu}>suwiti<span>.</span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          <span /> <span />
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href="mailto:hello@suwiti.dev" className="nav-availability" onClick={closeMenu}><i /> Available for work</a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow fade-up">Independent developer <span>—</span> Bangkok, TH</p>
          <h1 className="fade-up delay-1">Building digital<br /><em><BlurText>things</BlurText></em> with clarity.</h1>
          <div className="hero-bottom fade-up delay-2">
            <p>I’m Suwiti, a developer and designer creating purposeful experiences for the web. Currently focused on product, interaction, and the details in between.</p>
            <a className="circle-link" href="#work" aria-label="Scroll to selected work"><Arrow diagonal /></a>
          </div>
        </div>
        <div className="hero-art fade-up delay-2" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="orb"><span>✳</span></div>
          <p>SELECTED<br />WORK / 01—03</p>
        </div>
      </section>

      <div className="marquee" aria-hidden="true"><div className="marquee-track">DESIGN WITH INTENT <span>✳</span> CODE WITH CARE <span>✳</span> DESIGN WITH INTENT <span>✳</span> CODE WITH CARE <span>✳</span></div></div>

      <section className="section shell" id="work">
        <div className="section-heading reveal"><p className="eyebrow">01 / Selected work</p><p className="muted">A few things I’ve made</p></div>
        <div className="projects">
          {projects.map((project) => <article className="project reveal" key={project.number} onMouseEnter={() => setActiveProject(project.number)} onMouseLeave={() => setActiveProject(null)}>
            <SpotlightCard className={`project-visual ${project.className} ${activeProject === project.number ? 'hovered' : ''}`}><span>{project.accent}</span><div className="visual-shape" /></SpotlightCard>
            <div className="project-meta"><span className="project-number">{project.number}</span><div><h2>{project.title}</h2><p>{project.type}</p></div><span className="project-year">{project.year}</span><a href="#contact" aria-label={`Learn more about ${project.title}`}><Arrow /></a></div>
          </article>)}
        </div>
      </section>

      <section className="about section shell" id="about">
        <div className="section-heading reveal"><p className="eyebrow">02 / A little about me</p><p className="muted">The person behind the pixels</p></div>
        <div className="about-grid">
          <h2 className="reveal">Good work lives<br />between <em>logic</em><br />and <em>intuition.</em></h2>
          <div className="about-copy reveal"><p>I care about the space where technology meets human feeling. My approach is thoughtful, collaborative, and always curious — from the first rough sketch to the final line of code.</p><p>When I’m not building, you’ll find me collecting type specimens, walking through new neighbourhoods, or making an overly complicated coffee.</p><a className="text-link" href="mailto:hello@suwiti.dev">More about me <Arrow /></a></div>
        </div>
        <div className="skills reveal"><span>React</span><span>TypeScript</span><span>Next.js</span><span>UI / UX</span><span>Motion</span><span>Design systems</span></div>
      </section>

      <section className="experience section shell"><div className="section-heading reveal"><p className="eyebrow">03 / Experience</p><p className="muted">Places I’ve learned from</p></div><div className="timeline reveal"><div><span>2022 — Now</span><strong>Independent developer & designer</strong><p>Building digital products with people who care about the details.</p></div><div><span>2020 — 2022</span><strong>Product designer · Common Ground</strong><p>Shaping tools for creative teams across Southeast Asia.</p></div><div><span>2018 — 2020</span><strong>Frontend developer · Studio North</strong><p>Turning bold ideas into fast, accessible experiences.</p></div></div></section>

      <footer className="footer" id="contact"><div className="shell"><p className="eyebrow">Have a project in mind?</p><h2 className="reveal">Let’s make<br /><em>something good.</em></h2><a className="email-link reveal" href="mailto:hello@suwiti.dev">hello@suwiti.dev <Arrow diagonal /></a><div className="footer-bottom"><span>© 2024 Suwiti Portfolio</span><div><a href="https://github.com" target="_blank">GitHub</a><a href="https://linkedin.com" target="_blank">LinkedIn</a><a href="#top">Back to top ↑</a></div></div></div></footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
