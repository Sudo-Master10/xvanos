
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export const RSVP: React.FC = () => {
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');

  const sendWhatsApp = () => {
    const text = `¡Hola Fernanda! Confirmo mi asistencia a tus XV. Nombre: ${name}. Mensaje: ${msg}`;
    window.open(`https://wa.me/1234567890?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="relative max-w-4xl mx-auto py-10">
      {/* Decorative Line Art Sketches */}
      <div className="absolute top-0 left-0 w-32 h-32 opacity-10 -translate-x-full hidden lg:block">
        <img src="https://www.svgrepo.com/show/305263/flower.svg" alt="deco" className="w-full" />
      </div>
      <div className="absolute bottom-0 right-0 w-32 h-32 opacity-10 translate-x-full hidden lg:block">
        <img src="https://www.svgrepo.com/show/305263/flower.svg" alt="deco" className="w-full rotate-180" />
      </div>

      <div className="text-center mb-12">
        <h2 className="font-serif text-pink-700 text-4xl uppercase tracking-[0.3em] mb-4">Confirmar Asistencia</h2>
      </div>

      <div className="bg-[#e2b36e] p-8 md:p-16 rounded-sm shadow-2xl">
        <p className="text-white text-center font-serif italic text-xl mb-10">Ingresa los siguientes datos</p>
        
        <div className="space-y-6 max-w-xl mx-auto">
          <input 
            type="text" 
            placeholder="Nombre" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 bg-white outline-none border-none text-gray-700 rounded-sm"
          />
          <textarea 
            placeholder="Escribe algún mensaje..." 
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            className="w-full px-4 py-3 bg-white outline-none border-none text-gray-700 rounded-sm h-32 resize-none"
          />
          
          <button 
            onClick={sendWhatsApp}
            className="w-full bg-[#25D366] text-white py-3 px-6 rounded-sm font-semibold flex items-center justify-center space-x-3 hover:bg-[#128C7E] transition-colors shadow-lg"
          >
            <MessageCircle size={24} />
            <span className="uppercase tracking-widest text-xs">Enviar mensaje</span>
          </button>
        </div>
      </div>
    </div>
  );
};
