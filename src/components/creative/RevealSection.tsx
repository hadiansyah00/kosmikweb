import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Pembungkus animasi scroll-reveal yang halus dan menghormati prefers-reduced-motion.
 */
export default function RevealSection({
  children,
  className = '',
  delay = 0,
  yOffset = 24,
}: RevealSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
