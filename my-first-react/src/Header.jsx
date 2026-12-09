function Header() {
  const nama = 'Naufal Abyan'
  const tagline = 'Mahasiswa yang senang mengubah rasa ingin tahu menjadi sesuatu yang nyata.'

  return (
    <header className="hero">
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow"><span /> PROFIL MAHASISWA <span className="eyebrow-star">✳</span></p>
        <h1>
          Halo, saya
          <br />
          <span>{nama}</span>
          </h1>
        <p className="hero-tagline">{tagline}</p>
        <a className="hero-link" href="#projects">
          <span>Lihat proyek saya</span>
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path
                d="M4.167 10h11.666m0 0-5-5m5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
        </a>
        <div className="hero-caption">
          <span className="caption-line" />
          <span>Selalu penasaran, selalu belajar</span>
        </div>
      </div>

      <div className="hero-art">
        <div
          role="img"
          aria-label={`Placeholder foto profil ${nama}`}
          className="portrait-frame"
        >
          <div className="portrait-sun" />
          <div className="portrait-spark portrait-spark-one">✳</div>
          <div className="portrait-spark portrait-spark-two">✦</div>
          <div className="portrait-avatar">
            <img
              src="/profile-photo.jpeg"
              alt={`Foto profil ${nama}`}
            />
          </div>
          <span className="portrait-label">FOTO PROFIL</span>
          <span className="portrait-index">01 / INTRO</span>
        </div>
        <div className="art-note">
          <span className="art-note-icon">✳</span>
          <span><strong>Ingin tahu.</strong><br />Siap mencoba.</span>
        </div>
        <div className="art-sticker" aria-hidden="true">NA</div>
      </div>

      <div className="hero-bottom">
        <span>WEB DEVELOPMENT</span>
        <span className="hero-bottom-dot">✳</span>
        <span>IDEAS IN PROGRESS</span>
        <span className="hero-bottom-dot">✳</span>
        <span>LEARNING BY DOING</span>
      </div>
    </header>
  )
}

export default Header
