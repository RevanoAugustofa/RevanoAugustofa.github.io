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

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
)

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.92 0 1.66-.74 1.66-1.66 0-.91-.74-1.65-1.66-1.65-.92 0-1.66.74-1.66 1.65 0 .92.74 1.66 1.66 1.66m1.39 9.74v-8.37H5.07v8.37h2.78z" />
  </svg>
)

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const WhatsappIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.59.21-1.09.14-1.19-.06-.11-.22-.17-.47-.3z" />
  </svg>
)

const experiences = [
  {
    period: '2025 - Intern',
    role: 'Fullstack Developer',
    company: 'NuCare Lazisnu Cilacap',
    url: 'https://lazisnucilacap.com/',
    image: imgLazisnu,
    description: 'Mengoptimmalisasi website arsitektur frontend berperforma tinggi, design system internal, dan animasi interaktif responsif.',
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
    description: 'Membangun landing page untuk klinik Gigi, menampilkan informasi layanan, jadwal dokter, dan kontak dengan tampilan yang bersih dan responsif.',
    tech: ['React', 'Vite'],
  },
  {
    year: '2026',
    title: 'Sistem Pengelolaan Tugas Akhir Jurusan Komputer dan Bisnis PNC',
    tagline: 'Accessible UI primitives',
    // url: '',
    image: imgTugasAkhir,
    icon: '✦',
    description: 'Membangun sistem informasi pengelolaan tugas akhir mahasiswa Jurusan Komputer dan Bisnis PNC berbasis mobile, mencakup pengajuan judul, bimbingan, hingga penjadwalan sidang secara digital.',
    tech: ['Flutter', 'Laravel','Mysql','Firebase'],
  },
  {
    year: '2026',
    title: 'Sistem Akreditasi Jurusan Komputer dan Bisnis PNC',
    tagline: 'Real-time performance metrics',
    // url: '',
    image: imgAkreditasi,
    icon: '✦',
    description: 'Membangun sistem pengelolaan data akreditasi Jurusan Komputer dan Bisnis PNC, dilengkapi visualisasi data interaktif untuk memudahkan pelaporan dan monitoring standar akreditasi.',
    tech: ['Laravel', 'Chart.js', 'Livewire', 'Javascript', 'Mysql'],
  },
  // {
  //   year: '2025',
  //   title: 'Donatip (Platform Donasi)',
  //   tagline: 'Real-time performance metrics',
  //   // url: '',
  //   icon: '✦',
  //   description: 'Dashboard analitik interaktif untuk memonitor metrik performa aplikasi web secara real-time.',
  //   tech: ['Next.js', 'Chart.js', 'Supabase'],
  // },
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
  { label: 'GitHub', handle: '@revanoaugustofa', url: 'https://github.com/RevanoAugustofa', icon: GithubIcon },
  { label: 'LinkedIn', handle: 'in/revanoaugustofa', url: 'https://www.linkedin.com/in/revano-augustofa-210a41339/', icon: LinkedinIcon },
  { label: 'Instagram', handle: '@mixcroba', url: 'https://www.instagram.com/mixcroba', icon: InstagramIcon },
  { label: 'Email', handle: 'revanoa4945@gmail.com', url: 'mailto:revanoa4945@gmail.com', icon: EmailIcon },
  { label: 'WhatsApp', handle: '+62 83857973997', url: 'https://wa.me/6283857973997', icon: WhatsappIcon },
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

            <div className="header-info">
              <div className="header-title-row">
                <h1 className="site-title">Revano Augustofa</h1>
                <div className="header-social-links">
                  <a
                    href="https://github.com/RevanoAugustofa"
                    target="_blank"
                    rel="noreferrer"
                    className="header-icon-btn"
                    aria-label="GitHub"
                    title="GitHub"
                  >
                    <GithubIcon />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/revano-augustofa-210a41339/"
                    target="_blank"
                    rel="noreferrer"
                    className="header-icon-btn"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    <LinkedinIcon />
                  </a>
                  <a
                    href="https://www.instagram.com/mixcroba"
                    target="_blank"
                    rel="noreferrer"
                    className="header-icon-btn"
                    aria-label="Instagram"
                    title="Instagram"
                  >
                    <InstagramIcon />
                  </a>
                  <a
                    href="mailto:revanoa4945@gmail.com"
                    className="header-icon-btn"
                    aria-label="Email"
                    title="Email"
                  >
                    <EmailIcon />
                  </a>
                  <a
                    href="https://wa.me/6283857973997"
                    target="_blank"
                    rel="noreferrer"
                    className="header-icon-btn"
                    aria-label="WhatsApp"
                    title="WhatsApp"
                  >
                    <WhatsappIcon />
                  </a>
                </div>
              </div>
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
                      {exp.role} � {exp.company}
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
                          <span>Lihat Gambar ?</span>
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
                <span className="social-label">
                  {item.icon && React.createElement(item.icon)}
                  {item.label}
                </span>
                <span className="social-value">
                  <ArrowIcon />
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="footer-note">
          <span>&copy; {new Date().getFullYear()} � Crafted with care</span>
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
                Tutup ?
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}


export default App
