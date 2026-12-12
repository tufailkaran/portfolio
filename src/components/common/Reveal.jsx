import { motion } from 'framer-motion';

const offsets = {
  up: { y: 32, x: 0 },
  down: { y: -32, x: 0 },
  left: { x: -32, y: 0 },
  right: { x: 32, y: 0 },
  scale: { y: 0, x: 0 }
};

/** Scroll-triggered reveal wrapper used across every section. */
const Reveal = ({
  children,
  delay = 0,
  from = 'up',
  duration = 0.6,
  className = '',
  amount = 0.25,
  ...rest
}) => {
  const offset = offsets[from] ?? offsets.up;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset, scale: from === 'scale' ? 0.94 : 1 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
