
import React from 'react';
import { motion } from 'framer-motion';

export const IntroSection: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-pink-600 font-serif text-4xl uppercase tracking-[0.2em] mb-8">¡Mis Quince!</h2>
          <div className="flex flex-col md:flex-row items-center gap-8 text-left bg-pink-50/10 p-4">
             <img 
              src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=400" 
              className="w-48 h-48 object-cover rounded-sm shadow-lg"
              alt="Fernanda"
            />
            <div className="flex-1">
              <p className="text-gray-500 font-serif leading-relaxed mb-4 text-sm md:text-base">
                Fusce congue tempor nisl sed luctus. Vestibulum semper quis enim vitae posuere. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum ac odio nec lorem commodo.
              </p>
              <p className="font-serif text-gray-800 text-lg uppercase tracking-wider">Fernanda Ramírez <span className="text-pink-300 text-sm ml-2">- Festejada</span></p>
            </div>
          </div>
        </div>

        <div className="mt-24 grid md:grid-cols-2 items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-pink-700 font-serif text-3xl uppercase mb-6">Mi Sueño</h3>
            <p className="text-pink-400 font-serif italic mb-6">
              Itaque earum rerum hic tenetur a sapiente delectus reiciendis maiores alias consequatur aut.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt lorem sed velit tempor cursus. Morbi eu semper lacus, eget placerat mauris. Sed tincidunt tellus, porttitor id diam feugiat posuere nulla.
            </p>
          </motion.div>
          <div className="relative">
            <div className="absolute inset-0 border border-pink-100 rotate-6" />
            <img 
              src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=800&w=400" 
              className="w-full aspect-[4/3] object-cover relative z-10 shadow-xl"
              alt="Decorative"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
