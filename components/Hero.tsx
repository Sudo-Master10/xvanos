
import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0c0c0c]">
      {/* Animated Fireworks */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="firework firework-gold" style={{ left: '20%', top: '30%', animationDelay: '0s' }} />
        <div className="firework firework-pink" style={{ left: '80%', top: '20%', animationDelay: '0.5s' }} />
        <div className="firework firework-gold" style={{ left: '50%', top: '40%', animationDelay: '1.2s' }} />
        <div className="firework firework-pink" style={{ left: '15%', top: '70%', animationDelay: '1.8s' }} />
      </div>

      <div className="absolute inset-0 bg-cover bg-center opacity-30 z-0 scale-110" 
           style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=2000)' }} 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-black/60 z-1" />

      <div className="relative z-20 flex flex-col items-center max-w-5xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="mb-8"
        >
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-white/30 p-2 overflow-hidden shadow-2xl">
             <img 
              src="https://thebellasera.com/wp-content/uploads/2024/09/Quince-girl-red-2TG06078_sml-scaled.jpg" 
              alt="Fernanda" 
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </motion.div>

        <motion.h1 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="text-white font-script text-7xl md:text-9xl mb-6 drop-shadow-2xl"
        >
          Mis XV Años
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-white/80 font-serif text-lg md:text-xl tracking-widest uppercase mb-12 max-w-2xl px-6"
        >
          Fernanda invita cordialmente a ser testigo de su celebración y a festejar con nosotros en este día tan especial.
        </motion.p>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent"
        />
      </div>
    </div>
  );
};
