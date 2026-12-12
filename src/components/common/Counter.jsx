import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

const parse = (raw) => {
  const match = String(raw).match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  return { prefix: match[1], target: Number(match[2]), suffix: match[3] };
};

/** Counts up to a numeric value the first time it scrolls into view. */
const Counter = ({ value, duration = 1.4, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const parsed = parse(value);
  const isNumeric = parsed !== null;
  const target = parsed?.target ?? 0;
  const [tally, setTally] = useState(0);

  useEffect(() => {
    if (!inView || reduced || !isNumeric) return undefined;

    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setTally(Math.round(latest))
    });
    return () => controls.stop();
  }, [inView, reduced, duration, target, isNumeric]);

  if (!parsed) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      {parsed.prefix}
      {reduced ? target : tally}
      {parsed.suffix}
    </span>
  );
};

export default Counter;
