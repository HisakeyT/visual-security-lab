import { motion, useReducedMotion } from 'motion/react';

export type Point = readonly [number, number];
export default function Packet({ from, to, color, onComplete }: { from: Point; to: Point; color: string; onComplete: () => void }) {
  const reduced = useReducedMotion();
  return <motion.circle r={5} fill={color} stroke="#fff" initial={{ cx: from[0], cy: from[1] }} animate={{ cx: to[0], cy: to[1] }} transition={{ duration: reduced ? 0 : 0.8, ease: 'linear' }} onAnimationComplete={onComplete} />;
}
