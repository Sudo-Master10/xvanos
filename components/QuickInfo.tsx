
import React from 'react';
import { Calendar, MapPin } from 'lucide-react';

export const QuickInfo: React.FC = () => {
  return (
    <div className="bg-[#e2b36e] py-10 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 text-white">
        <div className="flex items-center justify-center space-x-6 border-b md:border-b-0 md:border-r border-white/20 pb-8 md:pb-0">
          <div className="p-4 border border-white/40 rounded-sm">
            <Calendar size={32} />
          </div>
          <div className="text-center md:text-left">
            <p className="italic text-xs opacity-80 mb-1 font-serif underline">¿Cuándo?</p>
            <h3 className="text-2xl md:text-3xl font-serif">15 de Mayo 2026</h3>
            <p className="text-xs opacity-80 mt-1 uppercase tracking-widest">Empieza a las : 17:00 hrs</p>
          </div>
        </div>

        <div className="flex items-center justify-center space-x-6">
          <div className="p-4 border border-white/40 rounded-sm">
            <MapPin size={32} />
          </div>
          <div className="text-center md:text-left">
            <p className="italic text-xs opacity-80 mb-1 font-serif underline">¿Dónde?</p>
            <h3 className="text-2xl md:text-3xl font-serif">Grand Velas Salon</h3>
            <p className="text-xs opacity-80 mt-1 uppercase tracking-widest">Nuevo Vallarta, Nayarit</p>
          </div>
        </div>
      </div>
    </div>
  );
};
