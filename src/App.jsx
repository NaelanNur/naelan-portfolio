import { useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, Instagram, Mail, Menu, Play,
  X, Camera, Clapperboard, Palette, Lightbulb, ExternalLink
} from "lucide-react";

const works = [
  {
    no: "01",
    type: "GRADUATION PHOTOGRAPHY",
    title: "Universitas Wijaya Kusuma (Meylani) Graduation Session",
    description: "Mengabadikan momen kebahagiaan dan pencapaian akademik melalui sesi foto wisuda yang ceria dan profesional.",
    image: "/images/foto_wisuda2.jpeg",
    tag: "Photography",

    photos:[
      "/images/foto_wisuda2.jpeg",
      "/images/foto_wisuda3.jpeg",
      "/images/foto_wisuda4.jpeg",
      "/images/foto_wisuda5.jpeg",
      "/images/foto_wisuda6.jpeg",
      "/images/foto_wisuda7.jpeg"
    ]
  },
  {
    no: "02",
    type: "LIFESTYLE PORTRAITURE",
    title: "Casual Outdoor Portrait (Azria)",
    description: "Sesi pemotretan portrait dengan gaya kasual, menonjolkan karakter natural dan estetika visual di luar ruangan.",
    image: "/images/foto_shoot.jpeg",
    tag: "Photography",
    
    photos:[
      "/images/foto_shoot1.jpeg",
      "/images/foto_shoot2.jpeg",
      "/images/foto_shoot3.jpeg",
    ]
  },
  {
    no: "03",
    type: "COMMERCIAL PRODUCT PHOTOGRAPHY",
    title: "Legensari Herbal Spice Shoot",
    description: "EFotografi komersial untuk produk Gula Rempah Legensari, menonjolkan komposisi bahan alami untuk meningkatkan daya tarik promosi.",
    image: "/images/foto_produk3.jpeg",
    tag: "Photography",

    photos:[
      "/images/foto_produk3.jpeg",
      "/images/foto_produk.jpeg",
      "/images/foto_produk4.jpeg",
    ]
  },
];

const skills = [
  { icon: Camera, title: "Photography", text: "Mengambil foto dengan memperhatikan sudut, komposisi, dan pencahayaan." },
  { icon: Palette, title: "Photo Editing", text: "Mengatur warna dan pencahayaan supaya hasil foto terlihat lebih enak." },
  { icon: Clapperboard, title: "Video Editing", text: "Membuat dan mengedit video pendek untuk media sosial." },
  { icon: Lightbulb, title: "Creative Thinking", text: "Mencari ide dan konsep untuk membuat konten yang menarik." }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="navbar">
        <a className="logo" href="#home" onClick={closeMenu}>ELAN<span>.</span></a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#works" onClick={closeMenu}>Works</a>
          <a href="#video" onClick={closeMenu}>Video</a>
        </nav>

        <a className="nav-cta" href="#contact">Let's Talk</a>
        <button className="menu-btn" aria-label="Buka menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
<section id="home" className="hero">
  <div className="hero-grid"></div>

  <div className="hero-content">
    <div className="hero-text">
      <p className="eyebrow">
        CONTENT CREATOR · VISUAL DESIGN · PHOTOGRAPHER
      </p>

      <h1>
        Capturing moments,
        <em> telling stories.</em>
      </h1>

      <div className="hero-footer">
        <p>
          Hi, I'm <strong>Naelan</strong>, usually called <strong>Elan. </strong> 
          I create visual content, digital experiences, and creative stories.
        </p>

        <a className="round-link" href="#works">
          Explore my work
          <ArrowDownRight size={20} />
        </a>
      </div>
    </div>

    <div className="hero-photo">
      <div className="photo-decoration"></div>

      <img
        src="/images/foto_elan.jpeg"
        alt="Naelan Nur Kartiko"
      />

      <div className="photo-label">
        <span>NAELAN NUR KARTIKO</span>
        {/* <span>CONTENT CREATOR</span> */}
      </div>
    </div>
  </div>
</section>

        <section id="about" className="about section">
          <p className="eyebrow">01 — ABOUT ME</p>
          <div className="about-grid">
            <h2>I see photography as a way to <em>preserve moments and tell stories.</em></h2>
            <div>
              <p>Saya adalah mahasiswa Informatika yang memiliki minat dalam content creation, desain visual, video editing, dan media digital.</p>
              <p>Saya senang mengubah ide menjadi konten kreatif yang menarik, informatif, dan mudah dipahami.</p>
              <a className="text-link" href="#contact">Get to know me <ArrowUpRight size={18} /></a>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <p className="eyebrow">02 — Skills & Tools</p>
          <h2 className="display-title">Skills & Creative Tools</h2>
          <div className="skills-grid">
            {skills.map(({icon: Icon, title, text}) => (
              <article className="skill-card" key={title}>
                <Icon size={30} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="tool-row">
            <span>CANVA</span><span>FIGMA</span><span>CAPCUT</span><span>Adobe Lightroom</span>
          </div>
        </section>

        <section id="works" className="section works">
          <p className="eyebrow">03 — SELECTED WORKS</p>
          <div className="section-heading">
            <h2 className="display-title">Creative Projects</h2>
            <p>Beberapa desain dan karya kreatif yang pernah saya buat.</p>
          </div>
          <div className="works-grid">
            {works.map((work) => (
              <button className="work-card" key={work.no} onClick={() => setSelected(work)}>
                <div className="work-image">
                  <img src={work.image} alt={work.title} />
                  <span>{work.no}</span>
                  <div className="image-overlay"><ExternalLink size={23} /></div>
                </div>
                <div className="work-info">
                  <small>{work.type}</small>
                  <h3>{work.title}</h3>
                  <p>{work.description}</p>
                  <b>{work.tag} <ArrowUpRight size={16} /></b>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section id="video" className="video-section">
          <div>
            <p className="eyebrow">04 — VIDEO CONTENT</p>
            <h2>Stories made <em>to be watched.</em></h2>
            <p className="video-copy">Video pendek untuk media sosial, mulai dari konsep, pengambilan video, hingga proses editing.</p>
            <div className="social-pills">
              <a
                href="https://www.instagram.com/reel/DGnZb83TTf1/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
                target="_blank"
                rel="noreferrer"
              >
                <Instagram size={18} />
                Instagram
              </a>

              <a
                href="https://vt.tiktok.com/ZS4rePnes/"
                target="_blank"
                rel="noreferrer"
              >
                <Play size={18} />
                TikTok
              </a>
            </div>
          </div>
          <div className="video-preview">
            <img src="/images/video.svg" alt="Preview video kreatif" />
            <a
              href="https://vt.tiktok.com/ZS4rePnes/"
              target="_blank"
              rel="noreferrer"
              className="play"
              aria-label="Buka video TikTok"
            >
              <Play fill="currentColor" size={27} />
            </a>
            <span className="video-label">CREATIVE REEL · 00:30</span>
          </div>
        </section>

        <section id="contact" className="contact section">
          <p className="eyebrow">05 — CONTACT</p>
          <h2>Have an idea? <em>Let's create it.</em></h2>
          <a className="email" href="mailto:naelannn1@gmail.com">naelannn1@gmail.com</a>
          <div className="contact-icons">
            <a href="https://www.instagram.com/xzzlan_nk?igsh=MTVzNTQ0YWEzMWJzOA==" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
            <a href="mailto:naelannn1@gmail.com" aria-label="Email"><Mail /></a>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Naelan Nur Kartiko</p>
      </footer>

{selected && (
  <div
    className="gallery-backdrop"
    onClick={() => setSelected(null)}
  >
    <div
      className="gallery-modal"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="gallery-header">
        <div>
          <p>{selected.type}</p>

          <h2>
            {selected.title}
          </h2>

          <span>
            {selected.photos.length} Photos
          </span>
        </div>

        <button
          className="gallery-close"
          onClick={() => setSelected(null)}
        >
          <X size={24} />
        </button>
      </div>

      <div className="photo-gallery">
        {selected.photos.map(
          (photo, index) => (
            <div
              className="gallery-photo"
              key={index}
            >
              <img
                src={photo}
                alt={`${selected.title} ${index + 1}`}
              />

              <span>
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          )
        )}
      </div>
    </div>
  </div>
)}
    </>
  );
}

export default App;