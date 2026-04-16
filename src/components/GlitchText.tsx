import { motion } from "motion/react";
import React from "react";

interface GlitchTextProps {
  text: string;
  className?: string;
}

export const GlitchText: React.FC<GlitchTextProps> = ({ text, className = "" }) => {
  return (
    <div className={`relative inline-block ${className}`}>
      <motion.span
        className="relative z-10 block"
        animate={{
          x: [0, -2, 2, -1, 1, 0],
          opacity: [1, 0.8, 1, 0.9, 1],
        }}
        transition={{
          duration: 0.2,
          repeat: Infinity,
          repeatType: "mirror",
          repeatDelay: Math.random() * 5,
        }}
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute top-0 left-0 z-0 block text-neon-pink opacity-70"
        animate={{
          x: [-2, 2, -2],
          y: [1, -1, 1],
        }}
        transition={{
          duration: 0.1,
          repeat: Infinity,
          repeatType: "mirror",
        }}
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute top-0 left-0 z-0 block text-neon-cyan opacity-70"
        animate={{
          x: [2, -2, 2],
          y: [-1, 1, -1],
        }}
        transition={{
          duration: 0.1,
          repeat: Infinity,
          repeatType: "mirror",
        }}
      >
        {text}
      </motion.span>
    </div>
  );
};
