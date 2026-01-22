
import React from 'react';

export const Navbar: React.FC = () => {
  const navItems = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Itinerario', href: '#itinerario' },
    { name: 'Testigos', href: '#testigos' },
    { name: 'Recuerdos', href: '#recuerdos' },
    { name: 'Detalles', href: '#detalles' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/20 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="text-white font-serif text-2xl tracking-tighter hidden md:block">F&L</div>
        <div className="flex gap-4 md:gap-8 mx-auto md:mx-0">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className="text-white text-[10px] md:text-xs uppercase tracking-widest hover:text-pink-200 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};
