
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Props {
  targetDate: string;
}

export const Countdown: React.FC<Props> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const Item = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center p-4 min-w-[80px] md:min-w-[120px]">
      <motion.span 
        key={value}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-3xl md:text-5xl font-serif text-pink-700"
      >
        {String(value).padStart(2, '0')}
      </motion.span>
      <span className="text-[10px] md:text-xs uppercase tracking-widest text-pink-300 mt-2">{label}</span>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="font-script text-4xl text-gray-700 mb-2">¡Falta Muy Poco!</h2>
        <div className="w-20 h-[2px] bg-pink-100 mx-auto" />
      </div>
      
      <div className="flex flex-wrap justify-center gap-2 md:gap-8 bg-white/50 backdrop-blur-sm rounded-full py-6 px-10 border border-pink-50 shadow-sm">
        <Item value={timeLeft.days} label="Días" />
        <Item value={timeLeft.hours} label="Horas" />
        <Item value={timeLeft.minutes} label="Minutos" />
        <Item value={timeLeft.seconds} label="Segundos" />
      </div>
    </div>
  );
};
