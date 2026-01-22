
import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Wallet, CreditCard } from 'lucide-react';

export const Gifts: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 text-center">
      <h2 className="font-script text-5xl text-pink-700 mb-4">Mesa de Regalos</h2>
      <p className="text-gray-500 mb-12 max-w-2xl mx-auto">
        Tu presencia es mi mejor regalo, pero si quieres tener un detalle conmigo, aquí te comparto algunas ideas que me harán mucha ilusión.
      </p>
      
      <div className="grid md:grid-cols-3 gap-8">
        <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-2xl shadow-sm border border-pink-50">
          <Gift className="mx-auto mb-4 text-pink-300" size={40} />
          <h4 className="font-serif text-lg mb-4 text-gray-700">Mesa Liverpool</h4>
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-6">Número de Evento: 123456</p>
          <button className="w-full py-2 border border-pink-200 text-pink-600 rounded-full text-xs uppercase tracking-widest hover:bg-pink-50 transition-colors">
            Ver Mesa
          </button>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-2xl shadow-sm border border-pink-50">
          <CreditCard className="mx-auto mb-4 text-pink-300" size={40} />
          <h4 className="font-serif text-lg mb-4 text-gray-700">Depósito Bancario</h4>
          <p className="text-xs text-gray-500 mb-2">BBVA - Fernanda López</p>
          <p className="text-xs font-mono text-gray-400">CLABE: 012 345 6789 0123 4567</p>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-2xl shadow-sm border border-pink-50">
          <Wallet className="mx-auto mb-4 text-pink-300" size={40} />
          <h4 className="font-serif text-lg mb-4 text-gray-700">Lluvia de Sobres</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Contaremos con un espacio especial para recibir tus buenos deseos en sobre durante la recepción.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
