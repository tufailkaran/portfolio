import { motion } from 'framer-motion';
import { stats } from '../../data/content';
import Counter from '../common/Counter';
import './Stats.css';

const Stats = () => (
  <section className="stats-section">
    <div className="container">
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: index * 0.09, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
            className="stat-card glass-card hairline"
          >
            <Counter value={stat.value} className="stat-value" />
            <p className="stat-label">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;
