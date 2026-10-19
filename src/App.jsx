import React from 'react'
import bnspJmp from './assets/img/BNSP JMP-1.png'
import bnspJwd from './assets/img/BNSP JWD-1.png'
import sertifikatJwd1 from './assets/img/Sertifikat_REVANO AUGUSTOFA_Junior Web Developer-1.png'
import sertifikatJwd2 from './assets/img/Sertifikat_REVANO AUGUSTOFA_Junior Web Developer-2.png'
import sertifikatMagang from './assets/img/Sertifikat Magang Lazisnu Cilacap-1.png'
import sertifikatTefa from './assets/img/Sertifikat TEFA-1.png'
import ifest2024 from './assets/img/Ifest_2024.png'
import osBasics from './assets/img/Operating_Systems_Basics_Badge20240705-7-bhbvju-1.png'
import clmsCert from './assets/img/clmsCertificate (1)-1.png'
import mtcnaCert from './assets/img/MTCNA.jpg'

import imgLazisnu from './assets/img/gambar_lazisnu.webp'
import imgKlinik from './assets/img/gambar_klinik.webp'
import imgTugasAkhir from './assets/img/gambar_sistempengelolaantugasakhir.webp'
import imgAkreditasi from './assets/img/gambar_sistemakreditasi.webp'

const ArrowIcon = () => (
  <svg
    className="arrow-icon"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3.5 1.5H10.5V8.5M10 2L1.5 10.5"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const experiences = [
  {
    period: '2025 - Intern',
    role: 'Fullstack Developer',
    company: 'NuCare Lazisnu Cilacap',
    url: 'https://lazisnucilacap.com/',
    image: imgLazisnu,
    description: 'Membangun arsitektur frontend berperforma tinggi, design system internal, dan animasi interaktif responsif.',
    tech: ['Laravel','PHP','Livewire', 'Tailwind'],
  },
]

const sideProjects = [
  {
    year: '2026',
    title: 'Website Klinik',
    tagline: 'Minimalist offline-first task tracker',
    url: 'https://klinik-seven-silk.vercel.app/',
    image: imgKlinik,
    icon: '✦',
    description: 'Aplikasi pencatatan tugas ultra-cepat berbasis keyboard navigation dengan sinkronisasi instan lokal.',
    tech: ['React', 'Vite'],
  },
  {
    year: '2026',
    title: 'Sistem Pengelolaan Tugas Akhir',
    tagline: 'Accessible UI primitives',
    // url: '',
    image: imgTugasAkhir,
    icon: '✦',
    description: 'Koleksi komponen UI modern dan accessible untuk web modern dengan micro-interactions elegan.',
    tech: ['Flutter', 'Laravel','Mysql','Firebase'],
  },
  {
    year: '2026',
    title: 'Sistem Akreditasi',
    tagline: 'Real-time performance metrics',
    // url: '',
    image: imgAkreditasi,
    icon: '✦',
    description: 'Dashboard analitik interaktif untuk memonitor metrik performa aplikasi web secara real-time.',
    tech: ['Laravel', 'Chart.js', 'Livewire', 'Javascript', 'Mysql'],
  },
  {
    year: '2025',
    title: 'Donatip (Platform Donasi)',
    tagline: 'Real-time performance metrics',
    // url: '',
    icon: '✦',
    description: 'Dashboard analitik interaktif untuk memonitor metrik performa aplikasi web secara real-time.',
    tech: ['Next.js', 'Chart.js', 'Supabase'],
  },
]
// const others =[
//    {
//     year: '2026',
//     title: 'Website',
//     tagline: 'Minimalist offline-first task tracker',
//     url: 'https://klinik-seven-silk.vercel.app/',
//     icon: '✦',
//     description: 'Aplikasi pencatatan tugas ultra-cepat berbasis keyboard navigation dengan sinkronisasi instan lokal.',
//     tech: ['React', 'Vite'],
//   },
// ]

const certificates = [
  {
    title: 'Junior Web Developer',
    issuer: 'BNSP (Badan Nasional Sertifikasi Profesi)',
    image: bnspJwd,
  },
  {
    title: 'Junior Mobile Programmer',
    issuer: 'BNSP (Badan Nasional Sertifikasi Profesi)',
    image: bnspJmp,
  },
  {
    title: 'Pelatihan Junior Web Developer (Halaman 1)',
    issuer: 'Digital Talent Scholarship / Kominfo',
    image: sertifikatJwd1,
  },
  {
    title: 'Pelatihan Junior Web Developer (Halaman 2)',
    issuer: 'Digital Talent Scholarship / Kominfo',
    image: sertifikatJwd2,
  },
  {
    title: 'MikroTik Certified Network Associate (MTCNA)',
    issuer: 'MikroTik Academy',
    image: mtcnaCert,
  },
  {
    title: 'Sertifikat Teaching Factory (TEFA)',
    issuer: 'TEFA Development Program',
    image: sertifikatTefa,
  },
  {
    title: 'Sertifikat Magang / Praktik Kerja Lapangan',
    issuer: 'NuCare Lazisnu Cilacap',
    image: sertifikatMagang,
  },
  {
    title: 'Informatics Festival (IFEST)',
    issuer: 'IFEST 2024',
    image: ifest2024,
  },
  {
    title: 'Operating Systems Basics Badge',
    issuer: 'Cisco Networking Academy',
    image: osBasics,
  },
  {
    title: 'CLMS Course Certificate',
    issuer: 'CLMS Certification',
    image: clmsCert,
  },

]

const socialLinks = [
  { label: 'GitHub', handle: '@revanoaugustofa', url: 'https://github.com/RevanoAugustofa' },
  { label: 'LinkedIn', handle: 'in/revanoaugustofa', url: 'https://linkedin.com' },
  { label: 'Instagram', handle: '@mixcroba', url: 'https://www.instagram.com/mixcroba' },
  { label: 'Email', handle: 'revanoa4945@gmail.com', url: 'mailto:revanoa4945@gmail.com' },
]

function App() {
  const [selectedCert, setSelectedCert] = React.useState(null)
  const [currentCertIndex, setCurrentCertIndex] = React.useState(0)
  const [isPaused, setIsPaused] = React.useState(false)
  const [isMobile, setIsMobile] = React.useState(false)

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 580)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const maxIndex = isMobile ? certificates.length - 1 : certificates.length - 2

  const prevCert = (e) => {
    e?.stopPropagation()
    setCurrentCertIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  const nextCert = React.useCallback((e) => {
    e?.stopPropagation()
    setCurrentCertIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }, [maxIndex])

  // Auto-play interval
  React.useEffect(() => {
    if (isPaused || selectedCert) return

    const timer = setInterval(() => {
      nextCert()
    }, 3500)

    return () => clearInterval(timer)
  }, [isPaused, selectedCert, nextCert])

  return (
    <>
      {/* Background visual accents */}
      <div className="ambient-glow" />
      <div className="noise-grid" />

      <main className="container">
        {/* Header / Intro */}
        <header className="header-wrapper">

          <div className="header-content">
            <div className="avatar-wrapper">
              <div className="avatar-circle">
                <span>V</span>
              </div>
            </div>

            <div>
              <h1 className="site-title">Revano Augustofa</h1>
              <p className="site-tagline">Fullstack Developer</p>
            </div>
          </div>
        </header>

        {/* About Section */}
        <section className="section-block">
          <h2 className="section-title">About</h2>
          <p className="about-text">
            Saya seorang Fresh Graduate D3 Teknik Informatika Politeknik Negeri Cilacap yang memiliki minat di bidang pengembangan website,
            aplikasi, dan desain digital. Saya berfokus pada pengembangan solusi digital yang fungsional, menarik, dan
            sesuai dengan kebutuhan pengguna. Dengan kemampuan bekerja secara mandiri maupun dalam tim, saya berkomitmen
            untuk terus mengembangkan keterampilan, memperluas pengetahuan, dan memperoleh pengalaman di bidang
            teknologi informasi.
          </p>
        </section>

        {/* Work Experience */}
        <section className="section-block">
          <h2 className="section-title">Work Experience</h2>
          <div>
            {experiences.map((exp, idx) => (
              <a
                key={idx}
                href={exp.url || '#'}
                target={exp.url ? '_blank' : '_self'}
                rel="noreferrer"
                className="card-item"
                style={{ cursor: exp.url ? 'pointer' : 'default' }}
              >
                <div className="item-date">{exp.period}</div>
                <div className="item-main">
                  {exp.image && (
                    <div className="item-thumb-wrapper">
                      <img
                        src={exp.image}
                        alt={`${exp.company} preview`}
                        className="item-thumb-img"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="item-header">
                    <span className="item-title">
                      {exp.role} – {exp.company}
                    </span>
                    {exp.url && <ArrowIcon />}
                  </div>
                  <p className="item-desc">{exp.description}</p>
                  <div className="tech-pills">
                    {exp.tech.map((t, i) => (
                      <span key={i} className="tech-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Side Projects */}
        <section className="section-block">
          <h2 className="section-title">Projects</h2>
          <div>
            {sideProjects.map((proj, idx) => (
              <a
                key={idx}
                href={proj.url}
                target="_blank"
                rel="noreferrer"
                className="card-item"
              >
                <div className="item-date">{proj.year}</div>
                <div className="item-main">
                  {proj.image ? (
                    <div className="item-thumb-wrapper">
                      <img
                        src={proj.image}
                        alt={`${proj.title} preview`}
                        className="item-thumb-img"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="project-icon-box">{proj.icon}</div>
                  )}
                  <div className="item-header">
                    <span className="item-title">{proj.title}</span>
                    <ArrowIcon />
                  </div>
                  <p className="item-desc">{proj.description}</p>
                  <div className="tech-pills">
                    {proj.tech.map((t, i) => (
                      <span key={i} className="tech-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* others
        <section className="section-block">
          <h2 className="section-title">Others</h2>
          <div>
            {others.map((proj, idx) => (
              <a
                key={idx}
                href={proj.url}
                target="_blank"
                rel="noreferrer"
                className="card-item"
              >
                <div className="item-date">{proj.year}</div>
                <div className="item-main">
                  <div className="project-icon-box">{proj.icon}</div>
                  <div className="item-header">
                    <span className="item-title">{proj.title}</span>
                    <ArrowIcon />
                  </div>
                  <p className="item-desc">{proj.description}</p>
                  <div className="tech-pills">
                    {proj.tech.map((t, i) => (
                      <span key={i} className="tech-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section> */}

        {/* Certificates Carousel */}
        <section className="section-block">
          <h2 className="section-title">Certificate</h2>
          <div
            className="carousel-wrapper"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <button
              type="button"
              className="carousel-nav-btn prev"
              onClick={prevCert}
              aria-label="Previous certificates"
            >
              &#8592;
            </button>
            <button
              type="button"
              className="carousel-nav-btn next"
              onClick={nextCert}
              aria-label="Next certificates"
            >
              &#8594;
            </button>

            <div className="carousel-viewport">
              <div
                className="carousel-track"
                style={{
                  transform: `translateX(-${currentCertIndex * (isMobile ? 100 : 50)}%)`,
                }}
              >
                {certificates.map((cert, idx) => (
                  <div key={idx} className="carousel-slide-item">
                    <div
                      className="carousel-card"
                      onClick={() => setSelectedCert(cert)}
                    >
                      <div className="carousel-img-wrapper">
                        <img
                          src={cert.image}
                          alt={cert.title}
                          className="carousel-img"
                          loading="lazy"
                        />
                        <div className="carousel-overlay">
                          <span>Lihat Gambar ↗</span>
                        </div>
                      </div>
                      <div className="carousel-card-footer">
                        <div className="carousel-title">{cert.title}</div>
                        <div className="carousel-issuer">{cert.issuer}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="carousel-dots">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`carousel-dot ${idx === currentCertIndex ? 'active' : ''}`}
                  onClick={() => setCurrentCertIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Connect & Links */}
        <section className="section-block">
          <h2 className="section-title">Connect</h2>
          <div className="social-links">
            {socialLinks.map((item, idx) => (
              <a
                key={idx}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="social-btn"
              >
                <span className="social-label">{item.label}</span>
                <span className="social-value">
                  {item.handle}
                  <ArrowIcon />
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="footer-note">
          <span>&copy; {new Date().getFullYear()} • Crafted with care</span>
          <span>Cilacap, Central Java</span>
        </footer>
      </main>

      {/* Image Preview Modal */}
      {selectedCert && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedCert.image}
              alt={selectedCert.title}
              className="modal-img"
            />
            <div className="modal-footer">
              <div>
                <div className="modal-caption-title">{selectedCert.title}</div>
                <div className="modal-caption-issuer">{selectedCert.issuer}</div>
              </div>
              <button
                className="modal-close-btn"
                onClick={() => setSelectedCert(null)}
              >
                Tutup ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}


export default App
