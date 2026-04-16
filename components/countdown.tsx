"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Countdown() {
  const targetDate = new Date("2026-08-20T11:00:00"); // Set tarikh majlis kau kat sini
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const TimeUnit = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center mx-3 md:mx-6">
      <span className="text-3xl md:text-5xl font-serif text-[#2D2D2D] font-light">
        {value.toString().padStart(2, '0')}
      </span>
      <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#D4AF37] mt-2">
        {label}
      </span>
    </div>
  );

  return (
    <section id="details" className="py-24 bg-white flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <h2 className="font-serif text-2xl text-[#2D2D2D] mb-12 italic">Counting the days to our forever</h2>
        
        <div className="flex items-center justify-center">
          <TimeUnit value={timeLeft.days} label="Days" />
          <div className="h-10 w-px bg-[#D4AF37]/30 self-start mt-2"></div>
          <TimeUnit value={timeLeft.hours} label="Hours" />
          <div className="h-10 w-px bg-[#D4AF37]/30 self-start mt-2"></div>
          <TimeUnit value={timeLeft.minutes} label="Minutes" />
          <div className="h-10 w-px bg-[#D4AF37]/30 self-start mt-2"></div>
          <TimeUnit value={timeLeft.seconds} label="Seconds" />
        </div>
      </motion.div>
    </section>
  );
}