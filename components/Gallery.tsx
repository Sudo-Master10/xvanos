
import React from 'react';
import { motion } from 'framer-motion';

const images = [
  'https://picsum.photos/id/1027/800/1200',
  'https://picsum.photos/id/64/800/1200',
  'https://picsum.photos/id/65/800/1200',
  'https://picsum.photos/id/1029/800/1200',
  'https://picsum.photos/id/1011/800/1200',
  'https://picsum.photos/id/1012/800/1200',
];

export const Gallery: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="font-script text-6xl text-pink-700 mb-4">Mi Galería</h2>
        <p className="text-gray-400 font-light italic">Momentos inolvidables camino a mis XV</p>
      </div>
      
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {images.map((src, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative group overflow-hidden rounded-2xl shadow-lg border-4 border-white"
          >
            <img 
              src={src} 
              alt={`Gallery ${index}`} 
              className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-pink-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
