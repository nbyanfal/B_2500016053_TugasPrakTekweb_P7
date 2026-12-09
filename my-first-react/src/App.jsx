import Header from './Header'
import About from './About'
import Projects from './Projects'

function App() {
  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse') return

    const shell = event.currentTarget
    shell.style.setProperty('--pointer-x', `${event.clientX}px`)
    shell.style.setProperty('--pointer-y', `${event.clientY}px`)
    shell.style.setProperty('--pointer-glow-opacity', '1')
  }

  const handlePointerLeave = (event) => {
    event.currentTarget.style.setProperty('--pointer-glow-opacity', '0')
  }

  return (
    <div
      className="site-shell"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="ambient-background" aria-hidden="true">
        <span className="ambient-orb ambient-orb-coral" />
        <span className="ambient-orb ambient-orb-lavender" />
        <span className="ambient-orb ambient-orb-lime" />
      </div>
      <main className="site-container">
        <nav className="site-nav" aria-label="Navigasi utama">
          <a className="brand-mark" href="#home" aria-label="Naufal Abyan, ke bagian atas">
            na<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#about">Tentang</a>
            <a href="#projects">Proyek</a>
          </div>
          <a className="nav-status" href="#about">
            <span />
            Sedang belajar
          </a>
        </nav>

        <div id="home">
          <Header />
        </div>

        <About />
        <Projects />

        <footer className="site-footer">
          <p>Dibuat dengan rasa ingin tahu <span aria-hidden="true">✳</span> dan React.</p>
          <p>© {new Date().getFullYear()} Naufal Abyan</p>
        </footer>
      </main>
    </div>
  )
}

export default App
