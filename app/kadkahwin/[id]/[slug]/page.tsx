import Hero from "@/components/hero";
import Countdown from "@/components/countdown";
import RSVP from "@/components/RSVP";
import MusicPlayer from "@/components/MusicPlayer";
import EventDetails from "@/components/Eventdetails";
import Navbar from "@/components/NavBar";

// Kod ni untuk buat Title kat tab browser tu jadi dinamik ikut nama pengantin
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const name = params.slug.replace('x', ' & ').toUpperCase();
  return {
    title: `Raikan Cinta | ${name}`,
  }
}

export default function WeddingPage({ params }: { params: { slug: string, id: string } }) {
  // Ini untuk tukar "sofiaxhaziq" jadi "SOFIA & HAZIQ"
  const coupleName = params.slug.replace('x', ' & ').toUpperCase();

  return (
    <main className="min-h-screen bg-[#FDFBF7] pb-32">
      {/* Kita hantar prop 'name' ke Hero supaya Hero boleh paparkan nama ikut URL */}
      <Hero name={coupleName} />
      
      <div id="details">
        <Countdown />
        <EventDetails />
      </div>

      <div id="rsvp">
        <RSVP />
      </div>
      
      <MusicPlayer />
      <Navbar />
    </main>
  );
}