import type { ReactNode } from 'react';
import { motion } from 'motion/react';

export const EASE_CALM: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 20,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE_CALM }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FloatingBotanicalAccent({
  className = '',
  duration = 7,
  yRange = 10,
}: {
  className?: string;
  duration?: number;
  yRange?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      animate={{
        y: [-yRange, yRange, -yRange],
        rotate: [-1.5, 1.5, -1.5],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={className}
    />
  );
}
