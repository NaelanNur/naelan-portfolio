import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Check,
  Code2,
  Copy,
  ExternalLink,
  GraduationCap,
  Instagram,
  Mail,
  Menu,
  Moon,
  Play,
  Send,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import {
  EXPERIENCE,
  CREATIVE_STACK,
  EDUCATION,
  EXPERIENCES,
  HERO_STATS,
  SITE,
  SKILLS,
  TOOLS,
  TECH_STACK,
  WORK_CATEGORIES,
  WORKS,
} from "./data/portfolioData";
import LightboxModal from "./components/LightboxModal";
import {
  EDITORIAL_EASE,
  SPRING_SNAPPY,
  SPRING_SOFT,
  ScrollProgressBar,
  VIEWPORT_ONCE,
  heroItemVariants,
  revealItemVariants,
  staggerContainer,
} from "./components/MotionPrimitives";

const NAV_ITEMS = [
  { id: "about", num: "01", label: "About", href: "#about" },
  { id: "experience", num: "02", label: "Experience", href: "#experience" },
  { id: "skills", num: "03", label: "Skills", href: "#skills" },
  { id: "works", num: "04", label: "Works", href: "#works" },
  { id: "video", num: "05", label: "Video", href: "#video" },
  { id: "contact", num: "06", label: "Contact", href: "#contact" },
];

const PROJECT_TYPES = [
  "Graduation / Portrait Shoot",
  "Product Photography",
  "Social Media & Reels Content",
  "Brand Campaign Collaboration",
  "Video Editing",
];

function getInitialTheme() {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
  }
  return "light";
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedWork, setSelectedWork] = useState(null);
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const toastTimerRef = useRef(null);
  const heroRef = useRef(null);

  const [brief, setBrief] = useState({
    name: "",
    brand: "",
    projectType: PROJECT_TYPES[0],
    message: "",
  });

  // Scroll-linked parallax drift on arch-framed hero portrait
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(heroScrollProgress, [0, 1], [0, 56]);
  const portraitImageY = useTransform(heroScrollProgress, [0, 1], [0, -28]);
  const portraitRingY = useTransform(heroScrollProgress, [0, 1], [0, -40]);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage("");
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("elan-theme", theme);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    const meta = document.getElementById("theme-color-meta");
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#0E141B" : "#F6F2EB");
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 260) {
        setActiveNav("home");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section for sliding navbar layoutId indicator
  useEffect(() => {
    const sectionIds = ["home", "about", "experience", "skills", "works", "video", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveNav(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const filteredWorks = useMemo(() => {
    if (activeCategory === "All") return WORKS;
    return WORKS.filter((work) => work.category === activeCategory);
  }, [activeCategory]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const closeMenu = () => setMenuOpen(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(SITE.email);
      } else {
        const input = document.createElement("textarea");
        input.value = SITE.email;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      showToast(`Email disalin: ${SITE.email}`);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast(`Salin manual: ${SITE.email}`);
    }
  };

  const handleBriefChange = (event) => {
    const { name, value } = event.target;
    setBrief((prev) => ({ ...prev, [name]: value }));
  };

  const handleBriefSubmit = (event) => {
    event.preventDefault();
    const senderName = brief.name.trim() || "Calon Kolaborator";
    const senderBrand = brief.brand.trim() ? ` (${brief.brand.trim()})` : "";
    const subject = `Kolaborasi ${brief.projectType} — ${senderName}${senderBrand}`;
    const bodyLines = [
      `Halo Elan,`,
      ``,
      `Saya ${senderName}${senderBrand}, tertarik untuk berkolaborasi di bidang ${brief.projectType}.`,
      ``,
      `Detail singkat:`,
      brief.message.trim() ||
      "(Tulis detail jadwal, lokasi, atau referensi konsep di sini)",
      ``,
      `Terima kasih!`,
      `${senderName}`,
    ];
    const mailtoUrl = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    window.location.href = mailtoUrl;
    showToast("Membuka draf email kolaborasi…");
  };

  const gridClass =
    filteredWorks.length === 1
  activeCategory === "Content & Brand"
    ? "works-grid works-grid--single"
    : filteredWorks.length === 3
      ? "works-grid works-grid--three"
      : "works-grid";
      : activeCategory === "All"
    ? "works-grid works-grid--editorial"
    : "works-grid works-grid--three";

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        {/* Scroll Progress Accent Line */}
        <ScrollProgressBar />

        {/* Floating Frosted Pill Navbar */}
        <motion.header
          className={`navbar-wrap ${scrolled ? "is-scrolled" : ""}`}
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        >
          <div className="navbar-pill">
            <a className="logo" href="#home" onClick={closeMenu}>
              {SITE.brand}
              <span>.</span>
            </a>

            <nav className="nav-links" aria-label="Navigasi utama">
              {NAV_ITEMS.slice(0, 5).map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={isActive ? "is-active" : ""}
                    onClick={() => setActiveNav(item.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-active-pill"
                        transition={SPRING_SNAPPY}
                        aria-hidden="true"
                      />
                    )}
                    <span className="nav-link-text">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="nav-actions">
              <motion.button
                type="button"
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={
                  theme === "light"
                    ? "Aktifkan mode gelap (Midnight)"
                    : "Aktifkan mode terang (Warm Editorial)"
                }
                title={
                  theme === "light"
                    ? "Dark (Midnight)"
                    : "Light (Warm Editorial)"
                }
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.93 }}
                transition={SPRING_SNAPPY}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    style={{ display: "grid", placeItems: "center" }}
                  >
                    {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
                  </motion.span>
                </AnimatePresence>
              </motion.button>

              <motion.a
                className="nav-cta"
                href="#contact"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
              >
                Let&apos;s Talk
              </motion.a>

              <motion.button
                type="button"
                className="menu-btn"
                aria-label="Buka menu navigasi"
                aria-expanded={menuOpen}
                aria-controls="mobile-drawer"
                onClick={() => setMenuOpen(true)}
                whileTap={{ scale: 0.93 }}
              >
                <Menu size={20} />
              </motion.button>
            </div>
          </div>
        </motion.header>

        {/* Mobile Glass Menu Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                className="drawer-backdrop"
                initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                animate={{ opacity: 1, backdropFilter: "blur(6px)" }}
                exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                onClick={closeMenu}
                aria-hidden="true"
              />
              <motion.aside
                id="mobile-drawer"
                className="mobile-drawer"
                aria-label="Menu navigasi mobile"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={SPRING_SOFT}
              >
                <div className="mobile-drawer__head">
                  <a className="logo" href="#home" onClick={closeMenu}>
                    {SITE.brand}
                    <span>.</span>
                  </a>
                  <motion.button
                    type="button"
                    className="drawer-close"
                    aria-label="Tutup menu"
                    onClick={closeMenu}
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.92 }}
                  >
                    <X size={20} />
                  </motion.button>
                </div>

                <motion.nav
                  className="mobile-drawer__links"
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                >
                  {NAV_ITEMS.map((item) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      variants={revealItemVariants}
                      whileHover={{ x: 6 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="drawer-num">{item.num}</span>
                      <span className="drawer-label">{item.label}</span>
                      <ArrowUpRight size={16} className="drawer-arrow" />
                    </motion.a>
                  ))}
                </motion.nav>

                <div className="mobile-drawer__footer">
                  <motion.button
                    type="button"
                    className="drawer-theme-btn"
                    onClick={toggleTheme}
                    whileTap={{ scale: 0.97 }}
                  >
                    {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
                    <span>
                      {theme === "light"
                        ? "Switch to Midnight Dark"
                        : "Switch to Warm Editorial"}
                    </span>
                  </motion.button>

                  <motion.a
                    className="drawer-cta"
                    href="#contact"
                    onClick={closeMenu}
                    whileTap={{ scale: 0.97 }}
                  >
                    Start a Collaboration
                    <ArrowUpRight size={17} />
                  </motion.a>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <main>
          {/* HERO */}
          <section id="home" className="hero" ref={heroRef}>
            <div className="hero-grid" aria-hidden="true" />
            <motion.div
              className="hero-glow hero-glow--coral"
              aria-hidden="true"
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.48, 0.65, 0.48],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <div className="hero-glow hero-glow--navy" aria-hidden="true" />

            <div className="hero-content container">
              <motion.div
                className="hero-text"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                <motion.p className="eyebrow" variants={heroItemVariants}>
                  CONTENT CREATOR · VISUAL DESIGN · PHOTOGRAPHER
                </motion.p>

                <h1>
                  <motion.span
                    className="headline-line"
                    variants={heroItemVariants}
                  >
                    Capturing moments,
                  </motion.span>
                  <motion.em
                    className="headline-line"
                    variants={heroItemVariants}
                  >
                    telling stories.
                  </motion.em>
                </h1>

                <motion.p className="hero-bio" variants={heroItemVariants}>
                  Hi, I&apos;m <strong>{SITE.fullName}</strong>, usually called{" "}
                  <strong>{SITE.nickname}</strong>. Mahasiswa Informatika yang
                  fokus pada content creation, desain visual, fotografi, dan
                  storytelling digital yang berkesan.
                </motion.p>

                <motion.div
                  className="hero-actions"
                  variants={heroItemVariants}
                >
                  <motion.a
                    className="hero-primary-btn"
                    href="#works"
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_SNAPPY}
                  >
                    Explore my work
                    <ArrowDownRight size={18} />
                  </motion.a>
                  <motion.a
                    className="hero-secondary-btn"
                    href="#experience"
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_SNAPPY}
                  >
                    Experience
                    <ArrowUpRight size={17} />
                  </motion.a>
                </motion.div>

                <motion.div
                  className="hero-stats"
                  aria-label="Ringkasan pencapaian"
                  variants={heroItemVariants}
                >
                  {HERO_STATS.map((stat) => (
                    <motion.div
                      className="hero-stat"
                      key={stat.label}
                      whileHover={{ y: -3 }}
                      transition={SPRING_SNAPPY}
                    >
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              <motion.div
                className="hero-visual"
                style={{ y: portraitY }}
                initial={{ opacity: 0, y: 34, scale: 0.95, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                transition={{
                  duration: 0.85,
                  delay: 0.22,
                  ease: EDITORIAL_EASE,
                }}
              >
                <div className="hero-photo-frame">
                  <div className="hero-photo">
                    <motion.div
                      className="photo-ring"
                      style={{ y: portraitRingY }}
                      aria-hidden="true"
                    />
                    <motion.img
                      src={SITE.heroImage}
                      alt={`${SITE.fullName} — Content Creator Portrait`}
                      fetchPriority="high"
                      decoding="async"
                      style={{ y: portraitImageY, scale: 1.06 }}
                    />
                    <motion.div
                      className="photo-label-glass"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.55,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <div>
                        <span className="photo-label-name">
                          NAELAN NUR KARTIKO
                        </span>
                        <span className="photo-label-sub">
                          Informatics Student · Creator
                        </span>
                      </div>
                      <span className="photo-status-dot" aria-hidden="true" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 01 — ABOUT ME */}
          <section id="about" className="about section">
            <motion.div
              className="about-orb about-orb--coral"
              aria-hidden="true"
              animate={{
                x: [0, 32, -18, 0],
                y: [0, -24, 18, 0],
                scale: [1, 1.12, 0.96, 1],
              }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="about-orb about-orb--slate"
              aria-hidden="true"
              animate={{
                x: [0, -28, 22, 0],
                y: [0, 26, -16, 0],
                scale: [1, 0.92, 1.08, 1],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            <motion.div
              className="container about-inner"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              <motion.p className="eyebrow" variants={revealItemVariants}>
                01 — ABOUT ME
              </motion.p>
              <div className="about-grid">
                <motion.h2 variants={revealItemVariants}>
                  I see photography as a way to{" "}
                  <em>preserve moments and tell stories.</em>
                </motion.h2>
                <motion.div
                  className="about-copy"
                  variants={revealItemVariants}
                >
                  <p>
                    Saya adalah mahasiswa Informatika yang memiliki minat dalam
                    content creation, desain visual, video editing, dan media
                    digital.
                  </p>
                  <p>
                    Saya senang mengubah ide menjadi konten kreatif yang
                    menarik, informatif, dan mudah dipahami — mulai dari sesi
                    foto editorial hingga konten promosi media sosial.
                  </p>

                  <div className="education-pill">
                    <div className="education-icon" aria-hidden="true">
                      <GraduationCap size={19} />
                    </div>
                    <div>
                      <span className="education-label">EDUCATION</span>
                      <strong>{EDUCATION.university}</strong>
                      <p className="education-meta">
                        {EDUCATION.degree} · {EDUCATION.period}
                      </p>
                    </div>
                  </div>

                  <motion.a
                    className="text-link"
                    href="#contact"
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_SNAPPY}
                  >
                    Get to know me
                    <ArrowUpRight size={18} />
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>
          </section>

          {/* 02 — EXPERIENCE */}
          <section id="experience" className="section experience">
            <div className="container">
              <motion.div
                className="section-head"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
              >
                <motion.div variants={revealItemVariants}>
                  <p className="eyebrow">02 — EXPERIENCE</p>
                  <h2 className="display-title">Work Experience</h2>
                </motion.div>
                <motion.p
                  className="section-lead"
                  variants={revealItemVariants}
                >
                  Pengalaman magang industri di bidang produksi konten digital
                  dan komunikasi visual untuk berbagai brand.
                </motion.p>
              </motion.div>

              <motion.article
                className="experience-card"
                variants={revealItemVariants}
              <motion.div
                className="experience-grid"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                whileHover={{ y: -5 }}
                transition={SPRING_SOFT}
              >
                <div className="experience-card__top">
                  <div className="experience-role-wrap">
                    <div className="experience-icon" aria-hidden="true">
                      <Briefcase size={22} />
                      {EXPERIENCES.map((exp) => (
                  <motion.article
                    className="experience-card"
                    key={exp.id}
                    variants={revealItemVariants}
                    whileHover={{ y: -5 }}
                    transition={SPRING_SOFT}
                  >
                    <div className="experience-card__top">
                      <div className="experience-role-wrap">
                        <div className="experience-icon" aria-hidden="true">
                          {exp.id === "deksoft" ? (
                            <Code2 size={21} />
                          ) : (
                            <Briefcase size={21} />
                          )}
                        </div>
                        <div>
                          <span className="experience-badge">{exp.badge}</span>
                          <h3>{exp.role}</h3>
                          <p className="experience-company">{exp.company}</p>
                        </div>
                      </div>

                      <div className="experience-period">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                    <div>
                      <span className="experience-badge">INTERNSHIP</span>
                      <h3>{EXPERIENCE.role}</h3>
                      <p className="experience-company">{EXPERIENCE.company}</p>
                    </div>
                  </div>

                  <div className="experience-period">
                    <Calendar size={15} />
                    <span>{EXPERIENCE.period}</span>
                  </div>
                </div>
                    {exp.highlights ? (
                      <ul className="experience-highlights">
                        {exp.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="experience-desc">{exp.description}</p>
                    )}

                    <p className="experience-desc">{EXPERIENCE.description}</p>

                    <div className="experience-brands-wrap">
                      <span className="experience-brands-label">
                        BRANDS HANDLED
                      </span>
                      <div className="brand-badges">
                        {EXPERIENCE.brands.map((brand) => (
                          <motion.span
                            className="brand-badge"
                            key={brand}
                            whileHover={{ y: -2, scale: 1.03 }}
                            transition={SPRING_SNAPPY}
                          >
                            {brand}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                  <div className="experience-brands-wrap">
                    <span className="experience-brands-label">
                      {exp.badgeLabel}
                    </span>
                    <div className="brand-badges">
                      {exp.badges.map((badge) => (
                        <motion.span
                          className="brand-badge"
                          key={badge}
                          whileHover={{ y: -2, scale: 1.03 }}
                          transition={SPRING_SNAPPY}
                        >
                          {badge}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.article>
                ))}
              </motion.div>
            </div>
          </section>

          {/* 03 — SKILLS & TOOLS */}
          <section id="skills" className="section skills">
            <div className="container">
              <motion.div
                className="section-head"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
              >
                <motion.div variants={revealItemVariants}>
                  <p className="eyebrow">03 — SKILLS &amp; TOOLS</p>
                  <h2 className="display-title">Skills &amp; Creative Tools</h2>
                </motion.div>
                <motion.p
                  className="section-lead"
                  variants={revealItemVariants}
                >
                  Perpaduan kepekaan visual, proses editing yang rapi, dan alur
                  kerja kreatif untuk kebutuhan digital.
                </motion.p>
              </motion.div>

              <motion.div
                className="skills-grid"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
              >
                {SKILLS.map(({ icon: Icon, title, text }) => (
                  <motion.article
                    className="skill-card"
                    key={title}
                    variants={revealItemVariants}
                    whileHover={{ y: -6, scale: 1.01 }}
                    transition={SPRING_SNAPPY}
                  >
                    <div className="skill-icon-box" aria-hidden="true">
                      <Icon size={24} />
                    </div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </motion.article>
                ))}
              </motion.div>

              <motion.div
                className="tools-panel"
                variants={revealItemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
              >
                <span className="tools-panel__label">CORE CREATIVE TOOLS</span>
                <div className="tool-row">
                  {TOOLS.map((tool) => (
                <span className="tools-panel__label">CREATIVE STACK</span>
                <div className="tool-row tool-row--five">
                  {CREATIVE_STACK.map((tool) => (
                    <motion.div
                      className="tool-item"
                      key={tool.name}
                      whileHover={{ y: -3, scale: 1.02 }}
                      transition={SPRING_SNAPPY}
                    >
                      <strong>{tool.name}</strong>
                      <span>{tool.role}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="tech-stack-divider" />

                <span className="tools-panel__label">TECH STACK</span>
                <div className="tech-pill-row">
                  {TECH_STACK.map((tech) => (
                    <motion.span
                      className="tech-pill"
                      key={tech}
                      whileHover={{ y: -2, scale: 1.04 }}
                      transition={SPRING_SNAPPY}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* 04 — SELECTED WORKS */}
          <section id="works" className="section works">
            <div className="container">
              <motion.div
                className="section-head"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
              >
                <motion.div variants={revealItemVariants}>
                  <p className="eyebrow">04 — SELECTED WORKS</p>
                  <h2 className="display-title">Creative Projects</h2>
                </motion.div>
                <motion.p
                  className="section-lead"
                  variants={revealItemVariants}
                >
                  Beberapa karya fotografi, visual branding, dan kampanye konten
                  yang pernah saya kerjakan.
                </motion.p>
              </motion.div>

              <motion.div
                className="filter-tabs"
                role="tablist"
                aria-label="Filter kategori karya"
                variants={revealItemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
              >
                {WORK_CATEGORIES.map((category) => {
                  const count =
                    category === "All"
                      ? WORKS.length
                      : WORKS.filter((w) => w.category === category).length;
                  const isActive = activeCategory === category;
                  return (
                    <motion.button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`filter-tab ${isActive ? "is-active" : ""}`}
                      onClick={() => setActiveCategory(category)}
                      whileTap={{ scale: 0.96 }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="filter-active-pill"
                          className="filter-active-pill"
                          transition={SPRING_SNAPPY}
                          aria-hidden="true"
                        />
                      )}
                      <span className="filter-tab-content">
                        <span>{category}</span>
                        <span className="filter-count">{count}</span>
                      </span>
                    </motion.button>
                  );
                })}
              </motion.div>

              <motion.div
                className={gridClass}
                layout
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              >
                <AnimatePresence mode="popLayout">
                  {filteredWorks.map((work, index) => {
                    const AppCardIcon = work.isAppCard ? work.appIcon : null;
                    const cardClasses = [
                      "work-card",
                      work.isCampaignCard ? "work-card--campaign" : "",
                      work.isAppCard ? "work-card--app" : "",
                      filteredWorks.length === 1 ? "work-card--single-split" : "",
                    ]
                      .filter(Boolean)
                      .join(" ");

                          {
                            work.isCampaignCard && (
                              <div className="campaign-cover-overlay">
                                <span className="campaign-cover-kicker">
                                  <Sparkles size={13} />
                                  {work.company}
                                </span>
                                <div className="campaign-cover-brands">
                                  {work.brands.map((brand) => (
                                    <span key={brand}>{brand}</span>
                                  ))}
                                  return (
                                  <motion.button
                                    type="button"
                                    layout
                                    className={cardClasses}
                                    key={work.no}
                                    onClick={() => setSelectedWork(work)}
                                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.94, filter: "blur(4px)" }}
                                    transition={{
                                      duration: 0.42,
                                      delay: Math.min(index * 0.05, 0.2),
                                      ease: EDITORIAL_EASE,
                                      layout: SPRING_SOFT,
                                    }}
                                    whileHover={{ y: -7, scale: 1.01 }}
                                    whileTap={{ scale: 0.97 }}
                                  >
                                    <div className="work-image">
                                      {work.isAppCard && AppCardIcon ? (
                                        <div
                                          className="app-cover"
                                          style={{ background: work.appTheme.gradient }}
                                        >
                                          <div className="app-cover__grid" aria-hidden="true" />
                                          <div
                                            className="app-cover__glow"
                                            style={{ background: work.appTheme.accent }}
                                            aria-hidden="true"
                                          />
                                          <div className="app-cover__center">
                                            <span className="app-cover__icon">
                                              <AppCardIcon size={34} />
                                            </span>
                                            <span className="app-cover__kicker">
                                              {work.appTheme.kicker}
                                            </span>
                                            <strong className="app-cover__name">
                                              {work.title}
                                            </strong>
                                            <span className="app-cover__stack">
                                              {work.appTheme.stackShort}
                                            </span>
                                          </div>
                                        </div>
                          </div>
                        )}
                                    ) : (
                                    <img
                                      src={work.image}
                                      alt={work.title}
                                      loading="lazy"
                                      decoding="async"
                                      style={{ objectPosition: work.imagePosition }}
                                    />
                          )}

                                    <span className="work-number-badge">{work.no}</span>
                                    <span className="work-count-badge">
                                      {work.slides.length}{" "}
                                      {work.isCampaignCard ? "Brands" : "Photos"}
                                    </span>
                                    {work.isCampaignCard && (
                                      <div className="campaign-cover-overlay">
                                        <span className="campaign-cover-kicker">
                                          <Sparkles size={13} />
                                          {work.company}
                                        </span>
                                        <div className="campaign-cover-brands">
                                          {work.brands.map((brand) => (
                                            <span key={brand}>{brand}</span>
                                          ))}
                                        </div>
                                      </div>
                                    )}

                                    <div className="image-overlay" aria-hidden="true">
                                      <span className="overlay-pill">
                                        <ExternalLink size={16} />
                                        Open Gallery
                                        <span className="work-number-badge">{work.no}</span>
                                        <span className="work-count-badge">
                                          {work.slides.length}{" "}
                                          {work.isCampaignCard
                                            ? "Brands"
                                            : work.isAppCard
                                              ? "Slides"
                                              : "Photos"}
                                        </span>

                                        <div className="image-overlay" aria-hidden="true">
                                          <span className="overlay-pill">
                                            <ExternalLink size={16} />
                                            {work.isAppCard ? "View Overview" : "Open Gallery"}
                                          </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="work-info">
                                  <small>{work.type}</small>
                                  <h3>{work.title}</h3>
                                  <p>{work.description}</p>
                                  <div className="work-info">
                                    <small>{work.type}</small>
                                    <h3>{work.title}</h3>
                                    <p>{work.description}</p>

                                    <div className="work-footer">
                                      <span className="work-tag">{work.category}</span>
                                      <span className="work-open-link">
                                        View details <ArrowUpRight size={15} />
                                      </span>
                                      <div className="work-footer">
                                        <span className="work-tag">{work.category}</span>
                                        <span className="work-open-link">
                                          View details <ArrowUpRight size={15} />
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </motion.button>
                  ))}
                              </motion.button>
                            );
                          })}
                      </AnimatePresence>
                    </motion.div>
            </div>
              </section>

              {/* 05 — VIDEO CONTENT */}
              <section id="video" className="video-section">
                <motion.div
                  className="container video-grid"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                >
                  <motion.div
                    className="video-text"
                    variants={staggerContainer}
                  >
                    <motion.p className="eyebrow" variants={revealItemVariants}>
                      05 — VIDEO CONTENT
                    </motion.p>
                    <motion.h2 variants={revealItemVariants}>
                      Stories made <em>to be watched.</em>
                    </motion.h2>
                    <motion.p
                      className="video-copy"
                      variants={revealItemVariants}
                    >
                      Video pendek untuk media sosial, mulai dari konsep,
                      pengambilan video, ritme storytelling, hingga proses editing
                      dengan CapCut.
                    </motion.p>
                    <motion.div
                      className="social-pills"
                      variants={revealItemVariants}
                    >
                      <motion.a
                        className="social-pill social-pill--primary"
                        href={SITE.instagramReelUrl}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ y: -3, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        transition={SPRING_SNAPPY}
                      >
                        <Instagram size={17} />
                        Instagram Reel
                        <ArrowUpRight size={15} />
                      </motion.a>

                      <motion.a
                        className="social-pill social-pill--ghost"
                        href={SITE.tiktokUrl}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ y: -3, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        transition={SPRING_SNAPPY}
                      >
                        <Play size={16} />
                        Watch on TikTok
                        <ArrowUpRight size={15} />
                      </motion.a>
                    </motion.div>
                  </motion.div>

                  <motion.div
                    className="video-card-wrap"
                    variants={revealItemVariants}
                  >
                    <motion.article
                      className="video-preview"
                      whileHover={{ y: -6, scale: 1.015 }}
                      transition={SPRING_SOFT}
                    >
                      <img
                        src={SITE.videoPreviewImage}
                        alt="Preview Creative Reel Naelan"
                        className="video-preview__bg"
                        loading="lazy"
                        decoding="async"
                      />
                      <div
                        className="video-preview__atmosphere"
                        aria-hidden="true"
                      />
                      <div className="video-preview__corners" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>

                      <div className="video-preview__top">
                        <span className="video-badge-glass">
                          <span className="rec-dot" aria-hidden="true" />
                          Creative Reel · 00:30
                        </span>
                      </div>

                      <motion.a
                        href={SITE.tiktokUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="video-play-btn"
                        aria-label="Putar Creative Reel di TikTok"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        transition={SPRING_SNAPPY}
                      >
                        <span className="play-ring" aria-hidden="true" />
                        <span className="play-core">
                          <Play fill="currentColor" size={26} />
                        </span>
                      </motion.a>

                      <div className="video-preview__bottom">
                        <div className="video-bottom-glass">
                          <div className="video-bottom-copy">
                            <strong>Short-form Reel</strong>
                            <span>Concept · Shoot · Edit</span>
                          </div>
                          <div className="video-bottom-links">
                            <a
                              href={SITE.instagramReelUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label="Buka Instagram Reel"
                            >
                              <Instagram size={16} />
                            </a>
                            <a
                              href={SITE.tiktokUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label="Buka TikTok"
                            >
                              <ExternalLink size={16} />
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  </motion.div>
                </motion.div>
              </section>

              {/* 06 — CONTACT */}
              <section id="contact" className="contact section">
                <div className="container">
                  <motion.div
                    className="contact-grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                  >
                    <motion.div
                      className="contact-intro"
                      variants={revealItemVariants}
                    >
                      <p className="eyebrow">06 — CONTACT</p>
                      <h2>
                        Have an idea? <em>Let&apos;s create it.</em>
                      </h2>
                      <p className="contact-lead">
                        Terbuka untuk kolaborasi fotografi, pembuatan konten sosial
                        media, campaign brand, maupun project kreatif lainnya.
                      </p>

                      <div className="email-action-row">
                        <a className="email-link" href={`mailto:${SITE.email}`}>
                          {SITE.email}
                        </a>
                        <motion.button
                          type="button"
                          className={`copy-email-btn ${copied ? "is-copied" : ""}`}
                          onClick={handleCopyEmail}
                          aria-label="Salin alamat email"
                          whileHover={{ y: -2, scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          transition={SPRING_SNAPPY}
                        >
                          {copied ? <Check size={16} /> : <Copy size={16} />}
                          <span>{copied ? "Copied!" : "Copy Email"}</span>
                        </motion.button>
                      </div>

                      <div className="contact-socials">
                        <motion.a
                          className="contact-social-pill"
                          href={SITE.instagramUrl}
                          target="_blank"
                          rel="noreferrer"
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          transition={SPRING_SNAPPY}
                        >
                          <Instagram size={17} />
                          <span>{SITE.instagramHandle}</span>
                          <ArrowUpRight size={15} />
                        </motion.a>
                        <motion.a
                          className="contact-social-pill"
                          href={`mailto:${SITE.email}`}
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          transition={SPRING_SNAPPY}
                        >
                          <Mail size={17} />
                          <span>Email Me</span>
                          <ArrowUpRight size={15} />
                        </motion.a>
                      </div>
                    </motion.div>

                    <motion.form
                      className="brief-card"
                      onSubmit={handleBriefSubmit}
                      variants={revealItemVariants}
                    >
                      <div className="brief-card__head">
                        <span className="eyebrow">QUICK BRIEF</span>
                        <h3>Send a collaboration draft</h3>
                      </div>

                      <div className="brief-row">
                        <label className="brief-field">
                          <span>Nama</span>
                          <input
                            type="text"
                            name="name"
                            value={brief.name}
                            onChange={handleBriefChange}
                            placeholder="Nama kamu"
                            required
                          />
                        </label>
                        <label className="brief-field">
                          <span>Brand / Organisasi</span>
                          <input
                            type="text"
                            name="brand"
                            value={brief.brand}
                            onChange={handleBriefChange}
                            placeholder="Opsional"
                          />
                        </label>
                      </div>

                      <label className="brief-field">
                        <span>Jenis Project</span>
                        <select
                          name="projectType"
                          value={brief.projectType}
                          onChange={handleBriefChange}
                        >
                          {PROJECT_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="brief-field">
                        <span>Ceritakan singkat kebutuhanmu</span>
                        <textarea
                          name="message"
                          rows="4"
                          value={brief.message}
                          onChange={handleBriefChange}
                          placeholder="Contoh: Butuh foto wisuda / produksi 4 konten Reels bulan depan…"
                          required
                        />
                      </label>

                      <motion.button
                        type="submit"
                        className="brief-submit-btn"
                        whileHover={{ y: -2, scale: 1.015 }}
                        whileTap={{ scale: 0.97 }}
                        transition={SPRING_SNAPPY}
                      >
                        <Send size={16} />
                        <span>Open Email Draft</span>
                      </motion.button>
                    </motion.form>
                  </motion.div>
                </div>
              </section>
            </main>

            <footer className="site-footer">
              <div className="container footer-inner">
                <p>© 2026 {SITE.fullName}</p>
                <div className="footer-links">
                  <a href="#about">About</a>
                  <a href="#experience">Experience</a>
                  <a href="#works">Works</a>
                  <a href="#contact">Contact</a>
                </div>
                <motion.a
                  href="#home"
                  className="back-to-top"
                  aria-label="Kembali ke atas"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Top</span>
                  <ArrowUp size={15} />
                </motion.a>
              </div>
            </footer>

            <LightboxModal
              work={selectedWork}
              onClose={() => setSelectedWork(null)}
            />

            {/* Toast Feedback */}
            <AnimatePresence>
              {toastMessage && (
                <motion.div
                  className="toast"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 20, x: "-50%", scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
                  exit={{ opacity: 0, y: 14, x: "-50%", scale: 0.95 }}
                  transition={SPRING_SNAPPY}
                >
                  <Check size={15} />
                  <span>{toastMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </MotionConfig>
        );
}

        export default App;
