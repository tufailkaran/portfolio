import { useCallback } from 'react';
import { motion } from 'framer-motion';
import { services } from '../../data/content';
import './Services.css';

const Services = () => {
  const trackPointer = useCallback((event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }, []);

  return (
    <section className="services-section" id="services">
      <div className="container">
        <span className="section-subtitle">What I Do</span>
        <h2 className="section-title">Specialized Solutions</h2>
        <p className="section-intro">
          From Adobe Commerce builds to warehouse automation and AI tooling —
          end-to-end engineering for commerce operations.
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.07, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -7 }}
              onPointerMove={trackPointer}
              className="service-card glass-card spotlight hairline"
            >
              <div className="service-icon-box">
                <span className="service-icon" aria-hidden="true">{service.icon}</span>
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.desc}</p>

              <div className="service-card-footer">
                <a href="#contact" className="learn-more">
                  Discuss a project
                  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
