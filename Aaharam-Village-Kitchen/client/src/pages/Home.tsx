import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Features } from "@/components/sections/Features";
import { Menu } from "@/components/sections/Menu";
import { Gallery } from "@/components/sections/Gallery";
import { Reservations } from "@/components/sections/Reservations";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col w-full relative">
      <Navbar />
      
      <main className="flex-1">
        <Hero />
        <About />
        <Features />
        <Menu />
        <Gallery />
        <Reservations />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
