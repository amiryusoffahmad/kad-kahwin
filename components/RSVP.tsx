"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function RSVP() {
  const [formData, setFormData] = useState({ name: "", attendance: "yes", pax: "1", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Data RSVP:", formData);
    setSubmitted(true);
    // Nanti kat sini kau sambung logic Supabase/API
  };

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-md mx-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl text-[#2D2D2D] mb-4">Kehadiran</h2>
          <p className="text-sm text-[#8C8C8C] font-light tracking-widest uppercase">RSVP Confirmation</p>
        </motion.div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-[#8C8C8C] mb-2">Nama Tetamu</label>
              <input 
                required
                type="text"
                className="w-full bg-[#F9F9F7] border-none px-4 py-3 text-sm focus:ring-1 focus:ring-[#D4AF37] outline-none transition-all"
                placeholder="Masukkan nama penuh"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#8C8C8C] mb-2">Kehadiran</label>
                <select 
                  className="w-full bg-[#F9F9F7] border-none px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#D4AF37]"
                  onChange={(e) => setFormData({...formData, attendance: e.target.value})}
                >
                  <option value="yes">Hadir</option>
                  <option value="no">Tidak Hadir</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#8C8C8C] mb-2">Bilangan Pax</label>
                <select 
                  className="w-full bg-[#F9F9F7] border-none px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#D4AF37]"
                  onChange={(e) => setFormData({...formData, pax: e.target.value})}
                >
                  {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Orang</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-widest text-[#8C8C8C] mb-2">Ucapan (Opsional)</label>
              <textarea 
                rows={4}
                className="w-full bg-[#F9F9F7] border-none px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#D4AF37]"
                placeholder="Tuliskan ucapan buat pengantin..."
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-[#2D2D2D] text-white py-4 text-xs uppercase tracking-[0.3em] hover:bg-[#D4AF37] transition-all duration-500"
            >
              Hantar RSVP
            </button>
          </form>
        ) : (
          <motion.div 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-center py-10 bg-[#F9F9F7] border border-[#D4AF37]/20"
          >
            <p className="font-serif italic text-[#D4AF37]">Terima kasih!</p>
            <p className="text-xs text-[#8C8C8C] mt-2 uppercase tracking-widest">Kehadiran anda telah direkodkan.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}