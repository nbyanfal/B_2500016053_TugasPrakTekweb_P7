function About() {
  const bio =
    'Saya sedang mempelajari pengembangan web dan senang mengubah ide menjadi sesuatu yang bisa digunakan. Buat saya, proses mencoba, menemukan solusi, dan belajar dari kesalahan sama menariknya dengan hasil akhir.'
  const skills = ['GPT', 'Claude', 'Copilot', 'Gemini', 'Grok', 'DeepSeek']
  const sedangBelajarPrompting = true

  return (
    <section id="about" className="about-section">
      <div className="section-heading">
        <p className="section-kicker"><span>01</span> TENTANG SAYA</p>
        <h2>Sedikit cerita<span>.</span></h2>
      </div>
      <div className="about-grid">
        <div className="about-story">
          <span className="quote-mark" aria-hidden="true">“</span>
          <p>{bio}</p>
          <div className="about-signoff">
            <span className="signoff-rule" />
            <span>Belajar satu hal baru setiap hari</span>
          </div>
        </div>
        <div className="about-toolbox">
          <div className="toolbox-heading">
            <div>
              <p className="mini-kicker">ALAT EKSPLORASI</p>
              <h3>Tools yang saya kenali</h3>
            </div>
            <span className="tool-count">{skills.length}</span>
          </div>
          <ul className="skill-list" aria-label="Daftar AI tools">
            {skills.map((skill, index) => (
              <li key={skill}>
                <span className="skill-number">0{index + 1}</span>
                {skill}
                <span className="skill-spark" aria-hidden="true">✳</span>
              </li>
            ))}
          </ul>
          <div className="focus-card">
            <span className="focus-icon" aria-hidden="true">✦</span>
            <div>
              <p className="mini-kicker">FOKUS SAAT INI</p>
              <p className="focus-text">
                {sedangBelajarPrompting
                  ? 'Belajar prompting dan mengikuti perkembangan AI'
                  : 'Mengembangkan proyek dengan AI'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
