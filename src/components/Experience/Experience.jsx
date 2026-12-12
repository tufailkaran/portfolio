import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { experience, education, certifications } from '../../data/content';
import Reveal from '../common/Reveal';
import './Experience.css';

const Experience = () => {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 55%']
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.001 });

  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <span className="section-subtitle">Career</span>
        <h2 className="section-title">Professional Journey</h2>

        <div className="experience-layout">
          <div className="timeline" ref={timelineRef}>
            <div className="timeline-rail" aria-hidden="true">
              <motion.div className="timeline-rail-fill" style={{ scaleY }} />
            </div>

            {experience.map((job, index) => (
              <motion.div
                key={`${job.role}-${job.period}`}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="timeline-item"
              >
                <span className="timeline-marker" aria-hidden="true" />
                <div className="timeline-card glass-card hairline">
                  <span className="timeline-period">{job.period}</span>
                  <h3 className="timeline-role">{job.role}</h3>
                  <p className="timeline-company">
                    {job.company} <span className="timeline-location">· {job.location}</span>
                  </p>
                  <ul className="timeline-points">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <aside className="experience-aside">
            <Reveal className="aside-card glass-card hairline" from="right">
              <h3 className="aside-title">
                <span aria-hidden="true">🎓</span> Education
              </h3>
              <p className="edu-degree">{education.degree}</p>
              <p className="edu-school">{education.school}</p>
              <p className="edu-period">{education.period}</p>
              <p className="edu-note">{education.note}</p>
            </Reveal>

            <Reveal className="aside-card glass-card hairline" from="right" delay={0.12}>
              <h3 className="aside-title">
                <span aria-hidden="true">📜</span> Certifications
              </h3>
              <ul className="cert-list">
                {certifications.map((cert) => (
                  <li key={cert.title}>
                    <span className="cert-title">{cert.title}</span>
                    <span className="cert-issuer">{cert.issuer}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Experience;
