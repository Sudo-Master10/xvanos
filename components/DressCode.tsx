
import React from 'react';
import { motion } from 'framer-motion';

export const DressCode: React.FC = () => {
  return (
    <div className="py-24 bg-white text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-4"
      >
        <h2 className="font-script text-5xl text-pink-700 mb-4">Código de Vestimenta</h2>
        <p className="text-gray-400 uppercase tracking-widest text-xs mb-12">Formal - Elegante</p>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 mb-6 flex items-center justify-center bg-pink-50 rounded-full p-6">
              <img src="https://www.svgrepo.com/show/447547/suit.svg" alt="Traje" className="w-full h-full opacity-60" />
            </div>
            <h4 className="font-serif text-xl mb-2 text-gray-700">Caballeros</h4>
            <p className="text-sm text-gray-400">Traje formal o Smoking</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 mb-6 flex items-center justify-center bg-pink-50 rounded-full p-6">
              <img src="https://www.svgrepo.com/show/244304/dress.svg" alt="Vestido" className="w-full h-full opacity-60" />
            </div>
            <h4 className="font-serif text-xl mb-2 text-gray-700">Damas</h4>
            <p className="text-sm text-gray-400">Vestido largo de noche</p>
          </div>
        </div>
        
        <div className="mt-16 p-6 border-t border-pink-50 max-w-lg mx-auto">
          <p className="text-gray-500 italic text-sm">
            Nota: Los tonos rosados están reservados exclusivamente para la festejada.
          </p>
        </div>
      </motion.div>
    </div>
  );
};
