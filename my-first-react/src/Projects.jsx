function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Halaman Profil Pribadi',
      description: 'Menyusun halaman profil yang rapi dan responsif sebagai langkah awal belajar React.',
      tools: ['React', 'Tailwind CSS'],
      preview: 'HELLO, WORLD',
      theme: 'profile',
    },
    {
      id: 2,
      title: 'Website Menu',
      description: 'Menampilkan pilihan menu dan informasi produk dalam tampilan yang mudah dibaca.',
      tools: ['HTML', 'CSS'],
      preview: 'MENU HARI INI',
      theme: 'menu',
    },
    {
      id: 3,
      title: 'Daftar Tugas',
      description: 'Konsep aplikasi sederhana untuk mencatat kegiatan dan menjaga aktivitas tetap teratur.',
      tools: ['JavaScript', 'React'],
      preview: 'MY TASKS',
      theme: 'tasks',
    },
  ]

  return (
    <section id="projects" className="projects-section">
      <div className="section-heading projects-heading">
        <div>
          <p className="section-kicker"><span>02</span> YANG SAYA KERJAKAN</p>
          <h2>Proyek pilihan<span>.</span></h2>
        </div>
        <span className="project-count">
          <strong>{projects.length}</strong> KARYA
        </span>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.id} className="project-card">
            <div className={`project-preview project-preview-${project.theme}`} aria-hidden="true">
              <div className="preview-toolbar">
                <span /><span /><span />
                <i />
              </div>
              <div className="preview-content">
                {project.theme === 'profile' && (
                  <div className="preview-profile">
                    <span className="preview-avatar">N</span>
                    <span className="preview-line preview-line-long" />
                    <span className="preview-line preview-line-short" />
                  </div>
                )}
                {project.theme === 'menu' && (
                  <div className="preview-menu">
                    <span className="preview-food preview-food-one" />
                    <span className="preview-food preview-food-two" />
                    <span className="preview-line preview-line-long" />
                    <span className="preview-line preview-line-short" />
                  </div>
                )}
                {project.theme === 'tasks' && (
                  <div className="preview-tasks">
                    <span className="preview-task-row"><i /> <b /></span>
                    <span className="preview-task-row"><i /> <b /></span>
                    <span className="preview-task-row"><i /> <b /></span>
                  </div>
                )}
                <p>{project.preview}</p>
                <span className="preview-arrow">↗</span>
              </div>
              <span className="preview-index">0{project.id}</span>
            </div>

            <div className="project-details">
              <p className="project-type">LATIHAN {project.id}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-tools" aria-label={`Teknologi untuk ${project.title}`}>
                {project.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
