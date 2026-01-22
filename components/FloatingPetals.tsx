
import React from 'react';
import { motion } from 'framer-motion';

export const FloatingPetals: React.FC = () => {
  const petals = Array.from({ length: 15 });

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            y: -100, 
            x: Math.random() * 100 + '%',
            rotate: 0 
          }}
          animate={{ 
            opacity: [0, 0.2, 0],
            y: '110vh',
            x: (Math.random() * 100 - 10) + '%',
            rotate: 360 
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 20,
            ease: "linear"
          }}
          className="absolute text-pink-200 opacity-20"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2C12,2 10,6 10,10C10,14 12,18 12,18C12,18 14,14 14,10C14,6 12,2 12,2Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
