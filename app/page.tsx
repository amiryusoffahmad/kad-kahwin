import Hero from "@/components/hero";
import Countdown from "@/components/countdown";
import Eventdetails from "@/components/Eventdetails";
import RSVP from "@/components/RSVP";
import MusicPlayer from "@/components/MusicPlayer";
import Navbar from "@/components/NavBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFBF7]"> {/* Warna background ala-ala kertas premium */}
      <Hero />
      <Countdown />
      <Eventdetails />
      <div id="rsvp">
        <RSVP />
      </div>
      {/* UI Elements */}
      <MusicPlayer />
      <Navbar />

      {/* Section Details (Placeholder) */}
      <div id="details" className="h-screen flex items-center justify-center"></div>
    </main>
  );
}