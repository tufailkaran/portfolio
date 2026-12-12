import { motion } from 'framer-motion';
import { skillGroups } from '../../data/content';
import './Skills.css';

const Skills = () => (
  <section className="skills-section" id="skills">
    <div className="container">
      <span className="section-subtitle">Expertise</span>
      <h2 className="section-title">Technical Proficiency</h2>
      <p className="section-intro">
        A full-stack toolkit built over six years of eCommerce and platform engineering.
      </p>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: index * 0.07, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
            className="skill-group glass-card hairline"
          >
            <div className="skill-group-header">
              <span className="skill-group-icon" aria-hidden="true">{group.icon}</span>
              <h3 className="skill-group-title">{group.title}</h3>
              <span className="skill-group-count">{group.skills.length}</span>
            </div>

            <motion.div
              className="skill-group-badges"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.3 }}
              variants={{ shown: { transition: { staggerChildren: 0.035, delayChildren: 0.1 } } }}
            >
              {group.skills.map((skill) => (
                <motion.span
                  key={skill}
                  className="skill-badge"
                  variants={{
                    hidden: { opacity: 0, scale: 0.85, y: 8 },
                    shown: { opacity: 1, scale: 1, y: 0 }
                  }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.06, y: -2 }}
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
