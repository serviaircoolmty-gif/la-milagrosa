import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Experiences from "@/components/Experiences";
import Horses from "@/components/Horses";
import Languages from "@/components/Languages";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <About />
        <Experiences />
        <Horses />
        <Languages />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
