"use client";
import { motion } from "framer-motion";
import { MapPin, Calendar, Clock } from "lucide-react";

const events = [
  {
    title: "Majlis Nikah",
    date: "Sabtu, 20 Ogos 2026",
    time: "10:00 AM",
    location: "Masjid Wilayah Persekutuan, Kuala Lumpur",
    mapUrl: "https://goo.gl/maps/example1",
    wazeUrl: "https://waze.com/ul/example1"
  },
  {
    title: "Majlis Resepi",
    date: "Sabtu, 20 Ogos 2026",
    time: "12:30 PM - 4:30 PM",
    location: "Dewan Melati, Putrajaya",
    mapUrl: "https://goo.gl/maps/example2",
    wazeUrl: "https://waze.com/ul/example2"
  }
];

export default function EventDetails() {
  return (
    <section className="py-20 px-6 bg-[#F9F9F7]">
      <div className="max-w-4xl mx-auto space-y-16">
        {events.map((event, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="text-center border-b border-[#D4AF37]/10 pb-16 last:border-0"
          >
            <h3 className="font-serif text-3xl text-[#2D2D2D] mb-8">{event.title}</h3>
            
            <div className="flex flex-col items-center space-y-4 text-[#555555] font-light tracking-wide">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-[#D4AF37]" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-[#D4AF37]" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-2 max-w-xs leading-relaxed">
                <MapPin size={16} className="text-[#D4AF37] shrink-0" />
                <span>{event.location}</span>
              </div>
            </div>

            {/* Buttons Layout */}
            <div className="flex justify-center gap-4 mt-10">
              <a 
                href={event.mapUrl} 
                target="_blank" 
                className="px-6 py-2 border border-[#D4AF37]/40 text-[#D4AF37] text-xs uppercase tracking-widest hover:bg-[#D4AF37] hover:text-white transition-all"
              >
                Google Maps
              </a>
              <a 
                href={event.wazeUrl} 
                target="_blank" 
                className="px-6 py-2 border border-[#D4AF37]/40 text-[#D4AF37] text-xs uppercase tracking-widest hover:bg-[#D4AF37] hover:text-white transition-all"
              >
                Waze
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}