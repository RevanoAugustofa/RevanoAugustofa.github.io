import React, { useState, useEffect } from 'react'

// Assets
import bnspJmp from './assets/img/BNSP JMP-1.png'
import bnspJwd from './assets/img/BNSP JWD-1.png'
import sertifikatMagang from './assets/img/Sertifikat Magang Lazisnu Cilacap-1.png'
import sertifikatTefa from './assets/img/Sertifikat TEFA-1.png'
import ifest2024 from './assets/img/Ifest_2024.png'
import osBasics from './assets/img/Operating_Systems_Basics_Badge20240705-7-bhbvju-1.png'
import clmsCert from './assets/img/clmsCertificate (1)-1.png'
import mtcnaCert from './assets/img/MTCNA.jpg'

import imgLazisnu from './assets/img/gambar_lazisnu.webp'
import imgKlinik from './assets/img/gambar_klinik.webp'
import imgBimbel from './assets/img/gambar_bimbel.webp'
import imgTugasAkhir from './assets/img/gambar_sistempengelolaantugasakhir.webp'
import imgAkreditasi from './assets/img/gambar_sistemakreditasi.webp'
import imgBengkel from './assets/img/gambar_inventoribengkel.webp'
// Icons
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

const ArrowUpRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
)

// Data
const projects = [
  {
    // year: '2026',
    
    title: 'Website NuCare Lazisnu Cilacap',
    category: 'Website',
    url: 'https://lazisnucilacap.com/',
    image: imgLazisnu,
    description: 'Mengoptimmalisasi website arsitektur frontend dan backend web, design system internal, dan animasi interaktif responsif.',
    tech: ['Laravel','PHP','Livewire', 'Tailwind', 'MySQL'],
  },
  {
    // year: '2026',
    title: 'Sistem Pengelolaan Tugas Akhir PNC',
    category: 'Mobile Application',
    url: '',
    image: imgTugasAkhir,
    description: 'Membangun sistem informasi pengelolaan tugas akhir mahasiswa Jurusan Komputer dan Bisnis PNC berbasis mobile, mencakup pengajuan judul, bimbingan, hingga penjadwalan sidang secara digital.',
    tech: ['Flutter', 'Laravel', 'MySQL', 'Firebase'],
  },
  {
    // year: '2026',
    title: 'Sistem Akreditasi Prodi TI',
    category: 'Data Dashboard',
    url: '',
    image: imgAkreditasi,
    description: 'Membangun sistem pengelolaan data akreditasi Prodi Teknik Informatika PNC, dilengkapi visualisasi data interaktif untuk memudahkan pelaporan dan monitoring standar akreditasi.',
    tech: ['Laravel', 'Livewire', 'Chart.js', 'MySQL'],
  },
  {
    // year: '2026',
    title: 'Website Bimbel',
    // category: 'Interactive Web',
    url: 'https://batirsinau.web.id/',
    image: imgBimbel,
    description: 'Membangun Website Bimbel yang di dalamnya terdapat sistem pengelolaan data terkait pembelajaran dan pembayaran administrasi tampilan yang responsif.',
    tech: ['Laravel','PHP' ,'Javascript' , 'Tailwind'],
  },
  {
    // year: '2026',
    title: 'Website Klinik Gigi',
    // category: 'Interactive Web',
    url: 'https://klinik-seven-silk.vercel.app/',
    image: imgKlinik,
    description: 'Membangun landing page klinik Gigi, menampilkan informasi layanan, jadwal dokter, dan kontak dengan tampilan yang bersih dan responsif.',
    tech: ['React', 'Vite', 'CSS'],
  },
  {
    // year: '2026',
    title: 'Inventori Bengkel',
    // category: 'Management System',
    url: '',
    image: imgBengkel,
    // description: 'Sistem manajemen suku cadang otomotif terstruktur dengan audit stok dan riwayat keluar-masuk barang secara real-time.',
    description: 'In Progress.',
    tech: ['React', 'Node.js', 'Supabase'],
  },
]

const certificates = [
  {
    title: 'Junior Web Developer',
    issuer: 'BNSP',
    image: bnspJwd,
  },
  {
    title: 'Junior Mobile Programmer',
    issuer: 'BNSP',
    image: bnspJmp,
  },

  {
    title: 'MTCNA (Network Associate)',
    issuer: 'MikroTik',
    image: mtcnaCert,
  },
  {
    title: 'Teaching Factory (TEFA)',
    issuer: 'TEFA Program',
    image: sertifikatTefa,
  },
  {
    title: 'Sertifikat Magang Lazisnu',
    issuer: 'Lazisnu Cilacap',
    image: sertifikatMagang,
  },
  {
    title: 'Informatics Festival (IFEST)',
    issuer: 'IFEST 2024',
    image: ifest2024,
  },
  {
    title: 'OS Basics Badge',
    issuer: 'Cisco Networking',
    image: osBasics,
  },
  {
    title: 'CLMS Course Certificate',
    issuer: 'CLMS Certification',
    image: clmsCert,
  },
]

const socialLinks = [
  { label: 'GitHub', url: 'https://github.com/RevanoAugustofa', icon: GithubIcon },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/revano-augustofa-210a41339/', icon: LinkedinIcon },
  { label: 'Instagram', url: 'https://www.instagram.com/mixcroba', icon: InstagramIcon },
  { label: 'WhatsApp', url: 'https://wa.me/6283857973997', icon: WhatsappIcon },
  { label: 'Email', url: 'mailto:revanoa4945@gmail.com', icon: EmailIcon },
]

function App() {
  const [navScrolled, setNavScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [showToTop, setShowToTop] = useState(false)
  const [selectedCert, setSelectedCert] = useState(null)
  const [currentCertPage, setCurrentCertPage] = useState(0)

  // 2 rows layout: 6 items per slide page (3 columns x 2 rows)
  const itemsPerPage = 6
  const totalCertPages = Math.ceil(certificates.length / itemsPerPage)
  const certPages = Array.from({ length: totalCertPages }, (_, i) =>
    certificates.slice(i * itemsPerPage, (i + 1) * itemsPerPage)
  )

  const prevCertPage = () => {
    setCurrentCertPage((prev) => (prev > 0 ? prev - 1 : totalCertPages - 1))
  }

  const nextCertPage = () => {
    setCurrentCertPage((prev) => (prev < totalCertPages - 1 ? prev + 1 : 0))
  }

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 30)
      setShowToTop(window.scrollY > 350)

      const sections = ['home', 'about', 'portfolio', 'experience', 'certificate', 'contact']
      const scrollPos = window.scrollY + 200

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      {/* Header / Navbar */}
      <header className={`site-header ${navScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="nav-wrapper">
            <a href="#home" className="brand-logo" onClick={closeMenu}>
              revano<span className="brand-dot"></span>
            </a>

            <nav>
              <ul className={`nav-menu ${menuOpen ? 'open' : ''}`}>
                <li>
                  <a
                    href="#home"
                    className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                    onClick={closeMenu}
                  >
                    Beranda
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
                    onClick={closeMenu}
                  >
                    Tentang Saya
                  </a>
                </li>
                <li>
                  <a
                    href="#portfolio"
                    className={`nav-link ${activeSection === 'portfolio' ? 'active' : ''}`}
                    onClick={closeMenu}
                  >
                    Portfolio
                  </a>
                </li>
                <li>
                  <a
                    href="#experience"
                    className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`}
                    onClick={closeMenu}
                  >
                    Pengalaman
                  </a>
                </li>
                <li>
                  <a
                    href="#certificate"
                    className={`nav-link ${activeSection === 'certificate' ? 'active' : ''}`}
                    onClick={closeMenu}
                  >
                    Sertifikat
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                    onClick={closeMenu}
                  >
                    Kontak
                  </a>
                </li>
              </ul>
            </nav>

            <a href="#contact" className="nav-status-badge">
              <span className="status-dot"></span>
              <span>Available for work</span>
            </a>

            <button
              type="button"
              className={`hamburger-btn ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
            >
              <span className="hamburger-line line-1"></span>
              <span className="hamburger-line line-2"></span>
              <span className="hamburger-line line-3"></span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="hero-section">
          <div className="container">
            <div className="hero-editorial">
              <div className="hero-kicker">Digital Portfolio &bull; 2026</div>
              <h1 className="hero-big-title">
                Halo Semua <br />
                <span className="italic-word">saya      </span> Revano Augustofa,
                <span className="hero-subtitle-role"> IT Programmer.</span>
              </h1>

              <div className="hero-bottom-row">
                <p className="hero-lead-text">
                Portofolio ini menampilkan proyek dan kontribusi saya sebagai pengembang di bidang teknologi.
                </p>

                <div className="hero-actions-group">
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                    <a href="#portfolio" className="btn-black">
                      Eksplor Proyek <ArrowUpRight />
                    </a>
                    <a href="#contact" className="btn-ghost">
                      Hubungi Saya
                    </a>
                  </div>

                  <div className="hero-socials-strip">
                    {socialLinks.map((item, idx) => (
                      <a
                        key={idx}
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="social-strip-btn"
                        title={item.label}
                        aria-label={item.label}
                      >
                        <item.icon />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-tag">[ 01 ] Tentang Saya</span>
                <h2 className="section-title">Tentang Saya</h2>
              </div>
              <span className="section-count">01 / 05</span>
            </div>

            <div className="about-two-columns">
              {/* Kolom Kiri: Profil & Deskripsi */}
              <div className="about-col-left">
                <h3 className="about-col-title">Profil &amp; Dedikasi</h3>
                <p className="about-col-text">
                  Saya seorang Fresh Graduate D3 Teknik Informatika Politeknik Negeri Cilacap yang memiliki minat tinggi di bidang pengembangan website, aplikasi mobile, dan desain digital.
                </p>
                <p className="about-col-text">
                  Berfokus pada perancangan solusi digital yang fungsional, terukur, dan sesuai dengan kebutuhan nyata pengguna. Terbiasa bekerja secara mandiri maupun berkolaborasi erat dalam tim teknis, dengan komitmen untuk terus memperluas wawasan dan menghadirkan karya teknologi berkualitas.
                </p>
              </div>

              {/* Kolom Kanan: Spesialisasi & Tech Stack */}
              <div className="about-col-right">
                <h3 className="about-col-title">Spesialisasi &amp; <em>Tech Stack</em> Inti</h3>
                <p className="about-col-text">
                  Sebagai Full Stack Web Developer, spesialisasi saya ada pada pengembangan sistem menggunakan PHP dengan framework Laravel. Keahlian utama saya meliputi:
                </p>
                <ul className="tech-stack-list">
                  <li className="tech-stack-item">
                    <strong>Backend :</strong> PHP (Laravel, Livewire), Node.js, CodeIgniter 4, RESTful API Development, dan arsitektur MVC.
                  </li>
                  <li className="tech-stack-item">
                    <strong>Database :</strong> MySQL / MariaDB / PostgreSQL (perancangan relasional, normalisasi data, query optimization), Firebase &amp; Supabase.
                  </li>
                  <li className="tech-stack-item">
                    <strong>Frontend dasar :</strong> React.js, Vite, JavaScript, Dart,Tailwind CSS, Bootstrap.
                  </li>
                  <li className="tech-stack-item">
                    <strong>Metodologi :</strong> Software Development Life Cycle (SDLC).
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-tag">[ 02 ] Karya Terpilih</span>
                <h2 className="section-title">Portofolio Proyek</h2>
              </div>
              <span className="section-count">02 / 05</span>
            </div>

            <div className="portfolio-cards-grid">
              {projects.map((proj, idx) => (
                <div key={idx} className="aww-project-card">
                  <div className="aww-project-media">
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} className="aww-project-img" loading="lazy" />
                    ) : (
                      <div className="aww-project-placeholder">✦</div>
                    )}
                    {/* <span className="aww-project-meta-pill">{proj.year}</span> */}
                  </div>

                  <div className="aww-project-info">
                    {/* <span className="aww-project-cat">{proj.category}</span> */}
                    <h3 className="aww-project-title">{proj.title}</h3>
                    <p className="aww-project-desc">{proj.description}</p>

                    <div className="aww-pills-row">
                      <div className="aww-pills">
                        {proj.tech.map((t, i) => (
                          <span key={i} className="aww-pill">
                            {t}
                          </span>
                        ))}
                      </div>

                      {proj.url && (
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noreferrer"
                          className="aww-demo-pill-link"
                        >
                          Lihat Live Demo <ArrowUpRight />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-tag">[ 03 ] Perjalanan Karir</span>
                <h2 className="section-title">Pengalaman</h2>
              </div>
              <span className="section-count">03 / 05</span>
            </div>

            <div className="experience-clean-list">
              <div className="experience-row">
                <div className="exp-period-col">
                  <div>Oktober - Sekarang</div>
                  <span className="exp-badge">Magang / Internship</span>
                </div>

                <div className="exp-main-col">
                  <h3>Content Creator</h3>
                  <a
                    href="https://siagapeduli.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="exp-company-link"
                  >
                    Siaga Peduli <ArrowUpRight />
                  </a>
                  <p className="exp-desc">
                    Membuat konten, mendokumentasi kegiatan dan membuat desain flayer untuk kebutuhan media sosial
                  </p>
                  <div className="aww-pills">
                    <span className="aww-pill">Kreatif</span>
                    <span className="aww-pill">Capcut</span>
                    <span className="aww-pill">Canva</span>
                    <span className="aww-pill">Figma</span>
                  </div>
                </div>
              </div>

              <div className="experience-row">
                <div className="exp-period-col">
                  <div>Agustus - Desember 2025</div>
                  <span className="exp-badge">Magang / Internship</span>
                </div>

                <div className="exp-main-col">
                  <h3>Fullstack Web Developer</h3>
                  <a
                    href="https://lazisnucilacap.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="exp-company-link"
                  >
                    NuCare Lazisnu Cilacap <ArrowUpRight />
                  </a>
                  <p className="exp-desc">
                    Mengoptimalkan arsitektur frontend  dan backend web, menerapkan design system internal, integrasi database, dan mengimplementasikan fitur manajemen pelaporan responsif.
                  </p>
                  <div className="aww-pills">
                    <span className="aww-pill">Laravel</span>
                    <span className="aww-pill">PHP</span>
                    <span className="aww-pill">Livewire</span>
                    <span className="aww-pill">Tailwind CSS</span>
                    <span className="aww-pill">MySQL</span>
                  </div>
                </div>
              </div>

              {/* tefa */}
              <div className="experience-row">
                <div className="exp-period-col">
                  <div>November 2023 - Januari 2025</div>
                  <span className="exp-badge">Teaching Factory (TeFa)</span>
                </div>

                <div className="exp-main-col">
                  <h3>Multimedia</h3>
                  <a
                    // href="https://lazisnucilacap.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="exp-company-link"
                  >
                  RSI Fatimah Cilacap (Teaching Factory JKB)
                  </a>
                  <p className="exp-desc">
                  Membuat desain leafet dan konten Instagram berdasarkan kebutuhan dan arahan klien.  
                  </p>
                </div>
              </div>

              {/* protic */}
              <div className="experience-row">
                <div className="exp-period-col">
                  <div>Januari 2025 - Agustus 2025</div>
                  <span className="exp-badge">Ormawa Protic</span>
                </div>

                <div className="exp-main-col">
                  <h3>Kominfo</h3>
                  <a
                    // href="https://lazisnucilacap.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="exp-company-link"
                  >
                  PROTIC (Programmer Technology Informatic Club) Politeknik Negeri Cilacap
                  </a>
                  <p className="exp-desc">
                    Membuat desain serta membuat konten video singkat bertema VTuber untuk mendukung publikasi dan
                    penyampaian informasi teknologi. 
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certificate Section - Dark Theme 2 Rows Slider */}
        <section id="certificate" className="cert-section-dark">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-tag">[ 04 ] Kualifikasi</span>
                <h2 className="section-title">Sertifikasi &amp; Lisensi</h2>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <span className="section-count">
                  {currentCertPage + 1} / {totalCertPages}
                </span>
                <div className="cert-slider-controls">
                  <button
                    type="button"
                    className="cert-nav-arrow"
                    onClick={prevCertPage}
                    aria-label="Slide sertifikat sebelumnya"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="cert-nav-arrow"
                    onClick={nextCertPage}
                    aria-label="Slide sertifikat berikutnya"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>

            <div className="cert-slider-wrapper">
              <div className="cert-slider-container">
                <div
                  className="cert-track"
                  style={{
                    transform: `translateX(-${currentCertPage * 100}%)`,
                  }}
                >
                  {certPages.map((pageItems, pageIdx) => (
                    <div key={pageIdx} className="cert-slide-page">
                      {pageItems.map((cert, idx) => (
                        <div
                          key={idx}
                          className="cert-clean-card"
                          onClick={() => setSelectedCert(cert)}
                        >
                          <div className="cert-clean-thumb">
                            <img src={cert.image} alt={cert.title} className="cert-clean-img" loading="lazy" />
                            <div className="cert-clean-overlay">
                              <span>Pratinjau Penuh ↗</span>
                            </div>
                          </div>
                          <div className="cert-clean-body">
                            <h4 className="cert-clean-title">{cert.title}</h4>
                            <span className="cert-clean-issuer">{cert.issuer}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Slider Dots */}
              {totalCertPages > 1 && (
                <div className="cert-pagination-dots">
                  {Array.from({ length: totalCertPages }).map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      type="button"
                      className={`cert-dot ${dotIdx === currentCertPage ? 'active' : ''}`}
                      onClick={() => setCurrentCertPage(dotIdx)}
                      aria-label={`Ke slide ${dotIdx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact">
          <div className="container">
            <div className="contact-editorial-box">
              <div>
                <span className="section-tag">[ 05 ] Hubungi Saya</span>
                <h2 className="contact-headline">
                  Mari wujudkan <br /> ide berikutnya.
                </h2>
                <p className="contact-subtext">
                  Selalu terbuka untuk kolaborasi, diskusi proyek, atau peluang profesional baru.
                </p>
              </div>

              <div className="contact-channels-list">
                <a
                  href="https://wa.me/6283857973997"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel-row"
                >
                  <div className="contact-channel-left">
                    <WhatsappIcon />
                    <span>WhatsApp (+62 838 5797 3997)</span>
                  </div>
                  <ArrowUpRight />
                </a>

                <a
                  href="mailto:revanoa4945@gmail.com"
                  className="contact-channel-row"
                >
                  <div className="contact-channel-left">
                    <EmailIcon />
                    <span>Email (revanoa4945@gmail.com)</span>
                  </div>
                  <ArrowUpRight />
                </a>

                <a
                  href="https://www.linkedin.com/in/revano-augustofa-210a41339/"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel-row"
                >
                  <div className="contact-channel-left">
                    <LinkedinIcon />
                    <span>LinkedIn (Revano Augustofa)</span>
                  </div>
                  <ArrowUpRight />
                </a>

                <a
                  href="https://github.com/RevanoAugustofa"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel-row"
                >
                  <div className="contact-channel-left">
                    <GithubIcon />
                    <span>GitHub (@RevanoAugustofa)</span>
                  </div>
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <div>
              <span>&copy; {new Date().getFullYear()} Revano Augustofa &bull; Cilacap, Indonesia</span>
            </div>

            <div className="footer-links">
              <a href="https://github.com/RevanoAugustofa" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/revano-augustofa-210a41339/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://www.instagram.com/mixcroba" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      <button
        type="button"
        className={`back-to-top ${showToTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Kembali ke atas"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      {/* Certificate Modal */}
      {selectedCert && (
        <div className="modal-backdrop" onClick={() => setSelectedCert(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedCert.image} alt={selectedCert.title} className="modal-img" />
            <div className="modal-footer">
              <div>
                <div className="modal-caption-title">{selectedCert.title}</div>
                <div className="modal-caption-issuer">{selectedCert.issuer}</div>
              </div>
              <button
                type="button"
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