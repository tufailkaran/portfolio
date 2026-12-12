import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { contactInfo, profile, heroRoles, projects } from '../../data/content';
import useTilt from '../../hooks/useTilt';
import './Hero.css';

const codeLines = [
  { t: 'const', k: 'engineer', v: '{' },
  { t: 'stack', v: "['Magento 2', 'Laravel', 'React']" },
  { t: 'focus', v: "'commerce + warehouse automation'" },
  { t: 'shipped', v: `${projects.length} production systems` },
  { t: 'status', v: "'open to new opportunities'" }
];

const Hero = () => {
  const reduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const { rotateX, rotateY, glowX, glowY, onPointerMove, onPointerLeave } = useTilt({ max: 11 });

  useEffect(() => {
    if (reduced) return undefined;
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % heroRoles.length), 3200);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <section className="hero" id="top">
      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="hero-text"
        >
          <motion.div
            className="badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <span className="badge-dot" aria-hidden="true" />
            {profile.availability}
          </motion.div>

          <h1 className="hero-title">
            Muhammad <span className="gradient-text">Tufail</span>
          </h1>

          <div className="hero-role" aria-live="polite">
            <span className="hero-role-prefix mono">&gt;</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={heroRoles[roleIndex]}
                className="hero-role-word"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                {heroRoles[roleIndex]}
              </motion.span>
            </AnimatePresence>
            <span className="hero-caret" aria-hidden="true" />
          </div>

          <p className="hero-description">
            I build enterprise <strong>Adobe Commerce</strong> systems, warehouse and
            shipping automation, and full-stack platforms — currently engineering for
            Tile Mountain (UK), and co-founder of <strong>BeingSoft</strong> and{' '}
            <strong>YokoTech</strong>.
          </p>

          <div className="hero-actions">
            <motion.a
              href="#projects"
              className="btn-primary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore {projects.length} Projects
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>
            <motion.a
              href={`mailto:${contactInfo.email}`}
              className="btn-secondary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Get In Touch
            </motion.a>
          </div>

          <div className="hero-socials">
            <a href={`mailto:${contactInfo.email}`} className="social-link">
              <span className="icon" aria-hidden="true">✉</span> {contactInfo.email}
            </a>
            <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="social-link">
              <span className="icon" aria-hidden="true">☎</span> {contactInfo.phone}
            </a>
            <a href={contactInfo.linkedin} target="_blank" rel="noreferrer" className="social-link">
              <span className="icon" aria-hidden="true">in</span> LinkedIn
            </a>
            <a href={contactInfo.github} target="_blank" rel="noreferrer" className="social-link">
              <span className="icon" aria-hidden="true">⌥</span> GitHub
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 40, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          style={{ perspective: 1200 }}
        >
          <motion.div
            className="code-card glass-card spotlight"
            style={{ rotateX, rotateY, '--mx': glowX, '--my': glowY, transformStyle: 'preserve-3d' }}
          >
            <div className="code-card-bar">
              <span className="dot dot-red" />
              <span className="dot dot-amber" />
              <span className="dot dot-green" />
              <span className="code-card-file mono">profile.ts</span>
            </div>

            <pre className="code-card-body mono">
              <code>
                {codeLines.map((line, index) => (
                  <motion.span
                    className="code-line"
                    key={line.t}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45 + index * 0.12, duration: 0.4 }}
                  >
                    <span className="code-gutter">{index + 1}</span>
                    {line.k ? (
                      <>
                        <span className="tok-key">{line.t}</span>{' '}
                        <span className="tok-fn">{line.k}</span>{' '}
                        <span className="tok-op">=</span> <span className="tok-op">{line.v}</span>
                      </>
                    ) : (
                      <>
                        <span className="code-indent" />
                        <span className="tok-prop">{line.t}</span>
                        <span className="tok-op">:</span>{' '}
                        <span className="tok-str">{line.v}</span>
                        <span className="tok-op">,</span>
                      </>
                    )}
                  </motion.span>
                ))}
                <motion.span
                  className="code-line"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1 }}
                >
                  <span className="code-gutter">{codeLines.length + 1}</span>
                  <span className="tok-op">{'};'}</span>
                </motion.span>
              </code>
            </pre>
          </motion.div>

          <motion.div
            className="float-chip chip-1"
            animate={reduced ? {} : { y: [0, -12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            ⚡ 5 carrier APIs unified
          </motion.div>
          <motion.div
            className="float-chip chip-2"
            animate={reduced ? {} : { y: [0, 12, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          >
            🏭 ERP ⇄ storefront in sync
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#services"
        className="scroll-cue"
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
      >
        <span className="scroll-cue-track">
          <motion.span
            className="scroll-cue-thumb"
            animate={reduced ? {} : { y: [0, 16, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        Scroll
      </motion.a>
    </section>
  );
};

export default Hero;
