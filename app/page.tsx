import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import ImpactStrip from "@/components/sections/ImpactStrip";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Awards from "@/components/sections/Awards";
import Certifications from "@/components/sections/Certifications";
import Hackathons from "@/components/sections/Hackathons";
import Publications from "@/components/sections/Publications";
import Testimonials from "@/components/sections/Testimonials";
import Extracurricular from "@/components/sections/Extracurricular";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ImpactStrip />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Awards />
      <Certifications />
      <Hackathons />
      <Publications />
      <Testimonials />
      <Extracurricular />
      <Contact />
    </main>
  );
}
