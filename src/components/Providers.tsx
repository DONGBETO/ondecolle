"use client";

import { MotionConfig } from "framer-motion";

// Réglages d'animation partagés : courbe fluide + respect de « réduire les animations ».
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionConfig>
  );
}
