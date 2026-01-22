
import React from 'react';
import { motion } from 'framer-motion';
import { Music, Utensils, GlassWater, Sparkles } from 'lucide-react';

const Item = ({ icon: Icon, title, desc, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="flex flex-col items-center text-center space-y-4"
  >
    <div className="w-20 h-20 rounded-full bg-[#e2b36e] flex items-center justify-center text-white shadow-lg transition-transform hover:scale-110">
      <Icon size={32} />
    </div>
    <h4 className="font-serif text-xl text-gray-700 italic">{title}</h4>
    <p className="text-xs text-gray-400 max-w-[150px] leading-relaxed uppercase tracking-widest">{desc}</p>
  </motion.div>
);

export const Itinerary: React.FC = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-center font-serif text-pink-700 text-4xl uppercase tracking-[0.3em] mb-20">Itinerario</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <Item icon={GlassWater} title="Recepción" desc="Tomate fotos con nosotros, mientras disfrutamos de un rico cocktail." delay={0.1} />
          <Item icon={Music} title="Primer Baile" desc="Acompáñanos al momento más emotivo de la fiesta." delay={0.2} />
          <Item icon={Utensils} title="Banquete" desc="Disfrutaremos de una deliciosa cena." delay={0.3} />
          <Item icon={Sparkles} title="Baile" desc="Impresiónanos con tus mejores pasos." delay={0.4} />
        </div>
      </div>
    </div>
  );
};
