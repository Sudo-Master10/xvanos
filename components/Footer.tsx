
import React from 'react';
import { Instagram, Facebook, Share2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-pink-50/50 py-16 text-center border-t border-pink-100">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="font-script text-4xl text-pink-700 mb-6">Fernanda</h2>
        <p className="text-gray-400 uppercase tracking-widest text-xs mb-10">Mis XV Años 2026</p>
        
        <div className="flex justify-center space-x-8 mb-12">
          <a href="#" className="p-3 bg-white rounded-full text-pink-400 hover:text-pink-600 shadow-sm transition-all transform hover:-translate-y-1">
            <Instagram size={20} />
          </a>
          <a href="#" className="p-3 bg-white rounded-full text-pink-400 hover:text-pink-600 shadow-sm transition-all transform hover:-translate-y-1">
            <Facebook size={20} />
          </a>
          <a href="#" className="p-3 bg-white rounded-full text-pink-400 hover:text-pink-600 shadow-sm transition-all transform hover:-translate-y-1">
            <Share2 size={20} />
          </a>
        </div>
        
        <p className="text-pink-300 font-serif text-lg mb-4">#XVFernanda2026</p>
        
        <div className="w-16 h-[1px] bg-pink-200 mx-auto mb-8" />
        
        <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em]">
          Diseñado con amor para este gran día
        </p>
      </div>
    </footer>
  );
};
