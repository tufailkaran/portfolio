import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

const links = [
  { href: '#services', label: 'Services', id: 'services' },
  { href: '#projects', label: 'Projects', id: 'projects' },
  { href: '#experience', label: 'Experience', id: 'experience' },
  { href: '#skills', label: 'Skills', id: 'skills' },
  { href: '#contact', label: 'Contact', id: 'contact' }
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 24
  );
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0.01, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <nav className="container navbar-inner" aria-label="Main navigation">
        <a href="#top" className="navbar-brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">MT</span>
          <span className="brand-name">Muhammad Tufail</span>
        </a>

        <button
          className="navbar-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`toggle-bar ${open ? 'bar-1-open' : ''}`} />
          <span className={`toggle-bar ${open ? 'bar-2-open' : ''}`} />
          <span className={`toggle-bar ${open ? 'bar-3-open' : ''}`} />
        </button>

        <div className={`navbar-links ${open ? 'navbar-links-open' : ''}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`navbar-link ${active === link.id ? 'navbar-link-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
              {active === link.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="navbar-underline"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </a>
          ))}
          <a href="#contact" className="navbar-cta" onClick={() => setOpen(false)}>
            Hire Me
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
