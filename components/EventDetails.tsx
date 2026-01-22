
import React from 'react';
import { motion } from 'framer-motion';

const DetailCard = ({ title, address, date, time, mapUrl }: any) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className="bg-black/40 backdrop-blur-md rounded-sm overflow-hidden border border-white/10 text-white"
  >
    <div className="bg-[#e2b36e] py-4 px-6 text-center">
      <h3 className="font-serif italic text-2xl">{title}</h3>
    </div>
    <div className="p-10 text-center space-y-6">
      <div className="border-y border-white/10 py-4">
        <p className="text-xs uppercase tracking-[0.4em] opacity-60 mb-2">Lugar</p>
        <p className="text-lg font-serif">Iglesia de Todos Los Santos</p>
      </div>
      
      <div className="py-2">
        <p className="text-sm font-serif opacity-80">{date}</p>
        <p className="text-sm font-serif opacity-80">{time}</p>
      </div>

      <div className="py-2">
        <p className="text-xs opacity-60 mb-2">{address}</p>
      </div>
      
      <a 
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-[#e2b36e] text-white px-8 py-2 rounded-sm text-[10px] uppercase tracking-[0.3em] font-bold shadow-lg hover:bg-[#d4a35e] transition-colors"
      >
        Ver ubicación
      </a>
    </div>
  </motion.div>
);

export const EventDetails: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12">
      <DetailCard 
        title="Ceremonia religiosa"
        address="Calle Monte Blanco, 55070 Ecatepec de Morelos"
        date="15 de Mayo de 2026"
        time="17:00 hrs"
        mapUrl="#"
      />
      <DetailCard 
        title="Recepción"
        address="Av. Cocoteros 98, Nuevo Vallarta, Nayarit"
        date="15 de Mayo de 2026"
        time="20:00 hrs"
        mapUrl="#"
      />
    </div>
  );
};
