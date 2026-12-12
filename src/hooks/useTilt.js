import { useCallback } from 'react';
import { useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Pointer-driven 3D tilt + spotlight position for a card.
 * Returns motion values plus the handlers to spread onto the element.
 */
export const useTilt = ({ max = 9 } = {}) => {
  const reduced = useReducedMotion();

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const sx = useSpring(x, { stiffness: 240, damping: 26, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 240, damping: 26, mass: 0.4 });

  const amount = reduced ? 0 : max;
  const rotateY = useTransform(sx, [0, 1], [-amount, amount]);
  const rotateX = useTransform(sy, [0, 1], [amount, -amount]);
  const glowX = useTransform(sx, (v) => `${(v * 100).toFixed(2)}%`);
  const glowY = useTransform(sy, (v) => `${(v * 100).toFixed(2)}%`);

  const onPointerMove = useCallback(
    (event) => {
      if (event.pointerType === 'touch') return;
      const rect = event.currentTarget.getBoundingClientRect();
      x.set((event.clientX - rect.left) / rect.width);
      y.set((event.clientY - rect.top) / rect.height);
    },
    [x, y]
  );

  const onPointerLeave = useCallback(() => {
    x.set(0.5);
    y.set(0.5);
  }, [x, y]);

  return { rotateX, rotateY, glowX, glowY, onPointerMove, onPointerLeave };
};

export default useTilt;
