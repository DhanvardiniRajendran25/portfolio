import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import ImpactStrip from "@/components/sections/ImpactStrip";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ImpactStrip />
      {/* Coming next: Photos, About, Skills, Experience, Education, Projects, Awards, Extracurricular, Testimonials, Certifications, Publications, Hackathons, Contact */}
    </main>
  );
}
