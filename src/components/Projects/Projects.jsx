import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, projectCategories } from '../../data/content';
import useTilt from '../../hooks/useTilt';
import ProjectModal from './ProjectModal';
import './Projects.css';

const PAGE_SIZE = 6;

const ProjectCard = ({ project, categoryLabel, onOpen }) => {
  const { rotateX, rotateY, glowX, glowY, onPointerMove, onPointerLeave } = useTilt({ max: 7 });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`project-card glass-card spotlight hairline ${project.featured ? 'project-featured' : ''}`}
      style={{ rotateX, rotateY, '--mx': glowX, '--my': glowY, perspective: 1000 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onOpen(project);
        }
      }}
      aria-label={`${project.title} — open details`}
    >
      <div className="project-image-box">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="project-image"
          loading="lazy"
        />
        <div className="project-overlay" />
        <div className="project-icon-tag" aria-hidden="true">{project.icon}</div>
        {project.featured && <span className="featured-badge">★ Featured</span>}
        <span className="project-category-tag">{categoryLabel(project.category)}</span>
        <span className="project-open-hint">
          View details
          <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
            <path
              d="M7 17L17 7M17 7H9M17 7v8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      <div className="project-info">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        {project.highlights && (
          <ul className="project-highlights">
            {project.highlights.slice(0, 3).map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}

        <div className="project-tech-stack">
          {project.tech.slice(0, 5).map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
          {project.tech.length > 5 && (
            <span className="tech-tag tech-tag-more">+{project.tech.length - 5}</span>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState(null);

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const visible = showAll ? filtered : filtered.slice(0, PAGE_SIZE);
  const categoryLabel = (key) => projectCategories.find((c) => c.key === key)?.label ?? key;

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <span className="section-subtitle">Portfolio</span>
        <h2 className="section-title">Case Studies</h2>
        <p className="section-intro">
          {projects.length} production systems across enterprise eCommerce, warehouse
          operations, AI tooling, and my own products. Tap any card for the full story.
        </p>

        <div className="project-filters" role="tablist" aria-label="Filter projects by category">
          {projectCategories.map((cat) => {
            const count =
              cat.key === 'all'
                ? projects.length
                : projects.filter((p) => p.category === cat.key).length;
            const isActive = filter === cat.key;

            return (
              <motion.button
                key={cat.key}
                role="tab"
                aria-selected={isActive}
                className={`filter-btn ${isActive ? 'filter-active' : ''}`}
                onClick={() => {
                  setFilter(cat.key);
                  setShowAll(false);
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="filter-pill"
                    className="filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="filter-label">{cat.label}</span>
                <span className="filter-count">{count}</span>
              </motion.button>
            );
          })}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                categoryLabel={categoryLabel}
                onOpen={setActive}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length > PAGE_SIZE && (
          <div className="projects-more">
            <motion.button
              className="btn-secondary"
              onClick={() => setShowAll((s) => !s)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {showAll ? 'Show Less' : `Show All ${filtered.length} Projects`}
            </motion.button>
          </div>
        )}
      </div>

      <ProjectModal
        project={active}
        categoryLabel={categoryLabel}
        onClose={() => setActive(null)}
      />
    </section>
  );
};

export default Projects;
