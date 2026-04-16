"use client";
import { Calendar, Heart, MapPin, MessageSquare } from "lucide-react";

export default function Navbar() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md">
      <div className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-2xl rounded-2xl flex justify-around items-center py-3 px-4">
        <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="flex flex-col items-center text-[#8C8C8C] hover:text-[#D4AF37] transition-colors">
          <Heart size={18} />
          <span className="text-[9px] uppercase mt-1 tracking-tighter">Home</span>
        </button>
        <button onClick={() => scrollTo('details')} className="flex flex-col items-center text-[#8C8C8C] hover:text-[#D4AF37] transition-colors">
          <Calendar size={18} />
          <span className="text-[9px] uppercase mt-1 tracking-tighter">Event</span>
        </button>
        <button onClick={() => scrollTo('details')} className="flex flex-col items-center text-[#8C8C8C] hover:text-[#D4AF37] transition-colors">
          <MapPin size={18} />
          <span className="text-[9px] uppercase mt-1 tracking-tighter">Maps</span>
        </button>
        <button onClick={() => scrollTo('rsvp')} className="flex flex-col items-center text-[#8C8C8C] hover:text-[#D4AF37] transition-colors">
          <MessageSquare size={18} />
          <span className="text-[9px] uppercase mt-1 tracking-tighter">RSVP</span>
        </button>
      </div>
    </div>
  );
}