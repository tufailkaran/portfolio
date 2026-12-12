import { motion, useScroll, useTransform } from 'framer-motion';
import './Aurora.css';

/** Animated gradient-mesh backdrop with a light scroll parallax. */
const Aurora = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '38%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-28%']);
  const y3 = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <div className="aurora" aria-hidden="true">
      <motion.span className="aurora-blob aurora-blob-1" style={{ y: y1 }} />
      <motion.span className="aurora-blob aurora-blob-2" style={{ y: y2 }} />
      <motion.span className="aurora-blob aurora-blob-3" style={{ y: y3 }} />
      <div className="aurora-grid" />
      <div className="aurora-noise" />
    </div>
  );
};

export default Aurora;
