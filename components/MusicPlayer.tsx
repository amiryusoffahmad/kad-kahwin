"use client";
import { useState, useRef, useEffect } from "react";
import { Music, Pause, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Ganti URL ni dengan link mp3 lagu pilihan (cth: Dropbox direct link atau public link)
  const musicUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"; 

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      <audio ref={audioRef} src={musicUrl} loop />
      
      <motion.button
        animate={{ rotate: isPlaying ? 360 : 0 }}
        transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
        onClick={togglePlay}
        className="w-12 h-12 bg-white/80 backdrop-blur-md border border-[#D4AF37]/30 rounded-full flex items-center justify-center shadow-lg text-[#D4AF37]"
      >
        {isPlaying ? <Music size={20} /> : <Play size={20} className="ml-1" />}
      </motion.button>

      {/* Label status kecil */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute right-14 top-3 bg-white/90 px-3 py-1 rounded-full border border-[#D4AF37]/20 shadow-sm"
          >
            <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] whitespace-nowrap">Now Playing</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}