
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickInfo } from './components/QuickInfo';
import { IntroSection } from './components/IntroSection';
import { Countdown } from './components/Countdown';
import { EventDetails } from './components/EventDetails';
import { FamilySection } from './components/FamilySection';
import { Itinerary } from './components/Itinerary';
import { Gallery } from './components/Gallery';
import { Gifts } from './components/Gifts';
import { RSVP } from './components/RSVP';
import { Footer } from './components/Footer';
import { FloatingPetals } from './components/FloatingPetals';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative overflow-x-hidden bg-[#fffdfd] selection:bg-pink-100 selection:text-pink-600">
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
          >
            <div className="text-center">
              <h1 className="text-3xl font-serif text-pink-300 animate-pulse uppercase tracking-[0.2em]">Cargando Sueños...</h1>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />
      <FloatingPetals />
      <MusicPlayer />
      
      <main className="relative z-10">
        <section id="inicio">
          <Hero />
        </section>

        <QuickInfo />
        
        <IntroSection />

        <section className="py-20 px-4 bg-pink-50/20">
          <Countdown targetDate="2026-05-15T18:00:00" />
        </section>

        <section id="recuerdos">
          <Gallery />
        </section>

        <section id="detalles" className="bg-cover bg-fixed bg-center relative py-24" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000)'}}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
          <div className="relative z-10">
            <h2 className="text-center text-white font-script text-6xl mb-16 drop-shadow-lg">Detalles del Evento</h2>
            <EventDetails />
          </div>
        </section>

        <section id="itinerario">
          <Itinerary />
        </section>

        <section id="testigos">
          <FamilySection />
        </section>

        <section className="bg-pink-50/30 py-20">
          <Gifts />
        </section>

        <section id="contacto" className="py-20 px-4 bg-white relative">
          <RSVP />
        </section>
        
        <Footer />
      </main>
    </div>
  );
}
