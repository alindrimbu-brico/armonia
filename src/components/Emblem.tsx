import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface EmblemProps {
  size?: number;
  className?: string;
  breathe?: boolean;
  title?: string;
}

/** The flame-in-a-circle brand mark — continuity with the printed book. */
export function Emblem({ size = 120, className, breathe = false, title = 'Armonia' }: EmblemProps) {
  const reduced = useReducedMotion();
  const animate =
    breathe && !reduced
      ? { scale: [1, 1.04, 1], opacity: [0.92, 1, 0.92] }
      : undefined;

  return (
    <motion.svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={title}
      animate={animate}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ overflow: 'visible' }}
    >
      <circle cx="60" cy="60" r="52" fill="none" stroke="var(--gold, #A9772F)" strokeWidth="1.1" />
      <circle cx="60" cy="60" r="46" fill="none" stroke="var(--gold, #A9772F)" strokeWidth="0.5" />
      <path
        d="M60 28 C70 44,80 52,72 66 C80 64,80 78,60 86 C40 78,40 64,48 66 C40 52,50 44,60 28 Z"
        fill="none"
        stroke="var(--ink, #2E2114)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M60 44 C66 54,68 60,63 68 C67 67,66 75,60 79 C54 75,53 67,57 68 C52 60,54 54,60 44 Z"
        fill="var(--gold, #A9772F)"
        opacity="0.16"
        stroke="var(--gold, #A9772F)"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="60" r="2.2" fill="var(--gold, #A9772F)" />
    </motion.svg>
  );
}
