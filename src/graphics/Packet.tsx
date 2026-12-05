import { motion, useReducedMotion } from 'motion/react';

export type Point = readonly [number, number];
export default function Packet({
  from,
  to,
  color,
  onComplete,
}: {
  from: Point;
  to: Point;
  color: string;
  onComplete: () => void;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.circle
      r={9}
      fill={color}
      stroke="#fff"
      strokeWidth={3}
      initial={{ cx: from[0], cy: from[1] }}
      animate={{ cx: to[0], cy: to[1] }}
      transition={{ duration: reduced ? 0 : 1.2, ease: 'linear' }}
      onAnimationComplete={onComplete}
    />
  );
}
