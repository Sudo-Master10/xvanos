
import React from 'react';
import { motion } from 'framer-motion';

const PersonCard = ({ img, name, role }: any) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="relative group"
  >
    <div className="aspect-[3/4] overflow-hidden rounded-sm">
      <img src={img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={name} />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
      <div className="absolute bottom-6 left-0 w-full text-center px-4">
        <h4 className="text-white font-serif text-xl uppercase tracking-widest mb-1">{name}</h4>
        <p className="text-pink-300 text-xs italic opacity-80">{role}</p>
      </div>
    </div>
  </motion.div>
);

export const FamilySection: React.FC = () => {
  return (
    <div className="py-24 bg-white px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center font-serif text-pink-700 text-4xl uppercase tracking-[0.2em] mb-20">Padrinos, Testigos y Amigos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <PersonCard img="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" name="Mark Sophia" role="Madrina" />
          <PersonCard img="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400" name="Henry Ken" role="Padrino" />
          <PersonCard img="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" name="Laura Hill" role="Amiga" />
          <PersonCard img="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" name="Edward" role="Amigo" />
        </div>
      </div>
    </div>
  );
};
