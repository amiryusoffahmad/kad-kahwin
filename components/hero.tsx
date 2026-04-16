"use client";
import { motion } from "framer-motion";

export default function Hero({ name }: { name?: string }) {
      return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 bg-[#F9F9F7]">
      {/* Leonardo.ai Background - Tekstur Kertas & Gold Lines */}
      <div 
        className="absolute inset-0 z-0 opacity-60"
        style={{ 
          backgroundImage: "url('/background-leonardo.png')", // Letak file dari Leonardo kat folder public
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      ></div>

      {/* Frame Gold Geometric (Optional: Kalau kau nak buat guna CSS) */}
      <div className="absolute inset-8 border border-[#D4AF37]/20 z-0 pointer-events-none"></div>

      {/* Content Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="z-10 flex flex-col items-center"
      >
        {/* Header Kecil */}
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="uppercase tracking-[0.5em] text-[10px] md:text-xs text-[#8C8C8C] mb-12"
        >
          The Wedding of
        </motion.p>
        
        {/* Nama Pengantin - Focus on Typography */}
        <div className="flex flex-col items-center mb-12">
          <h1 className="text-5xl md:text-7xl font-serif text-[#2D2D2D] font-light tracking-tight">
            Sofia
          </h1>
          <span className="text-2xl md:text-3xl font-serif text-[#D4AF37] my-2 italic">&</span>
          <h1 className="text-5xl md:text-7xl font-serif text-[#2D2D2D] font-light tracking-tight">
            Haziq
          </h1>
        </div>
        
        {/* Tarikh & Lokasi */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center"
        >
          <p className="text-sm md:text-base text-[#555555] tracking-widest font-light mb-1">
            20 . 08 . 2026
          </p>
          <p className="text-[10px] md:text-xs text-[#8C8C8C] uppercase tracking-[0.2em]">
            Kuala Lumpur, Malaysia
          </p>
        </motion.div>

        {/* Minimalist Button */}
        <motion.button 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          whileHover={{ letterSpacing: "0.2em" }}
          className="mt-16 px-10 py-3 border border-[#D4AF37]/50 text-[#D4AF37] text-[10px] uppercase tracking-widest transition-all duration-500 hover:bg-[#D4AF37] hover:text-white"
          onClick={() => document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Open Invitation
        </motion.button>
      </motion.div>

      {/* Subtle Bottom Accent */}
      <div className="absolute bottom-8 w-px h-16 bg-linear-to-b from-[#D4AF37]/50 to-transparent"></div>
    </section>
  );
}