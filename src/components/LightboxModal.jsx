import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Layers,
  Sparkles,
  Code2,
} from "lucide-react";
import { EDITORIAL_EASE, SPRING_SOFT } from "./MotionPrimitives";

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? 48 : -48,
    scale: 0.98,
    filter: "blur(4px)",
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.36,
      ease: EDITORIAL_EASE,
    },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? -48 : 48,
    scale: 0.98,
    filter: "blur(4px)",
    transition: {
      duration: 0.24,
      ease: EDITORIAL_EASE,
    },
  }),
};

export default function LightboxModal({ work, onClose }) {
  const [[activeIndex, direction], setSlideState] = useState([0, 0]);

  useEffect(() => {
    setSlideState([0, 0]);
  }, [work]);

  useEffect(() => {
    if (!work) return;

    const total = work.slides.length;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        setSlideState(([prev]) => [(prev + 1) % total, 1]);
      } else if (event.key === "ArrowLeft") {
        setSlideState(([prev]) => [(prev - 1 + total) % total, -1]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [work, onClose]);

  const total = work ? work.slides.length : 0;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const current = work ? work.slides[safeIndex] || work.slides[0] : null;

  const paginate = (dir) => {
    if (total <= 1) return;
    setSlideState(([prev]) => [(prev + dir + total) % total, dir]);
  };

  const goToIndex = (idx) => {
    setSlideState(([prev]) => [idx, idx >= prev ? 1 : -1]);
  };

  const AppSlideIcon = current?.kind === "app" ? current.icon || Code2 : null;

  return (
    <AnimatePresence>
      {work && current && (
        <motion.div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
          animate={{ opacity: 1, backdropFilter: "blur(14px)" }}
          exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          onClick={onClose}
        >
          <motion.div
            className="lightbox-panel"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={SPRING_SOFT}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-topbar">
              <div className="lightbox-meta-head">
                <span className="eyebrow">
                  {work.no} — {work.type}
                </span>
                <h2 id="lightbox-title">{work.title}</h2>
              </div>

              <motion.button
                type="button"
                className="lightbox-close"
                onClick={onClose}
                aria-label="Tutup lightbox"
                whileHover={{ scale: 1.06, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                transition={{ duration: 0.22 }}
              >
                <X size={20} />
              </motion.button>
            </div>

            <div className="lightbox-stage">
              {total > 1 && (
                <motion.button
                  type="button"
                  className="lightbox-arrow lightbox-arrow--prev"
                  onClick={() => paginate(-1)}
                  aria-label="Slide sebelumnya"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <ChevronLeft size={22} />
                </motion.button>
              )}

              <AnimatePresence mode="wait" custom={direction}>
                {current.kind === "photo" && (
                  <motion.figure
                    key={`${work.no}-photo-${safeIndex}`}
                    className="lightbox-figure"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <img
                      src={current.src}
                      alt={current.alt}
                      className="lightbox-image"
                    />
                    {current.caption && (
                      <figcaption className="lightbox-caption">
                        {current.caption}
                      </figcaption>
                    )}
                  </motion.figure>
                )}

                {current.kind === "campaign" && (
                  <motion.article
                    key={`${work.no}-campaign-${safeIndex}`}
                    className="campaign-slide"
                    style={{ "--slide-accent": current.accent }}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <div className="campaign-slide__orb" aria-hidden="true" />
                    <div className="campaign-slide__content">
                      <div className="campaign-slide__top">
                        <span className="campaign-pill">
                          <Sparkles size={13} />
                          PT Wiratek Solusi Asia
                        </span>
                        <span className="campaign-num">
                          {current.index} / {String(total).padStart(2, "0")}
                        </span>
                      </div>

                      <h3>{current.brand}</h3>
                      <p className="campaign-scope">{current.scope}</p>
                      <p className="campaign-summary">{current.summary}</p>

                      <div className="campaign-deliverables">
                        {current.deliverables.map((item) => (
                          <span key={item}>
                            <Layers size={13} />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                )}

                {current.kind === "app" && AppSlideIcon && (
                  <motion.article
                    key={`${work.no}-app-${safeIndex}`}
                    className="campaign-slide"
                    style={{
                      "--slide-accent": current.accent,
                      background: current.gradient,
                    }}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <div className="campaign-slide__orb" aria-hidden="true" />
                    <div className="campaign-slide__content">
                      <div className="campaign-slide__top">
                        <span className="campaign-pill">
                          <AppSlideIcon size={14} />
                          {current.label}
                        </span>
                        <span className="campaign-num">
                          {current.index} / {String(total).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="app-slide-heading">
                        <span className="app-slide-icon-box" aria-hidden="true">
                          <AppSlideIcon size={28} />
                        </span>
                        <h3>{current.appName}</h3>
                      </div>

                      <p className="campaign-summary">{current.summary}</p>

                      <div className="campaign-deliverables">
                        {current.highlights.map((item) => (
                          <span key={item}>
                            <Code2 size={13} />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                )}
              </AnimatePresence>

              {total > 1 && (
                <motion.button
                  type="button"
                  className="lightbox-arrow lightbox-arrow--next"
                  onClick={() => paginate(1)}
                  aria-label="Slide berikutnya"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <ChevronRight size={22} />
                </motion.button>
              )}
            </div>

            <div className="lightbox-bottom">
              <div className="lightbox-details">
                <p className="lightbox-description">{work.description}</p>
                <div className="lightbox-tools">
                  {work.tools.map((tool) => (
                    <span className="tool-chip" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lightbox-nav-footer">
                <span className="lightbox-counter">
                  {String(safeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>

                {total > 1 && (
                  <div
                    className="lightbox-thumbs"
                    role="tablist"
                    aria-label="Pilih slide"
                  >
                    {work.slides.map((slide, idx) => (
                      <motion.button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={idx === safeIndex}
                        aria-label={`Lihat slide ${idx + 1}`}
                        className={`lightbox-thumb ${
                          idx === safeIndex ? "is-active" : ""
                        }`}
                        onClick={() => goToIndex(idx)}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                      >
                        {slide.kind === "photo" ? (
                          <img src={slide.src} alt="" loading="lazy" />
                        ) : (
                          <span>{slide.index}</span>
                        )}
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <p className="lightbox-hint">
              Gunakan tombol <kbd>←</kbd> <kbd>→</kbd> untuk berpindah dan{" "}
              <kbd>Esc</kbd> untuk menutup.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
