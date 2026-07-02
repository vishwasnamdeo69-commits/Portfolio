import Navbar from "@/components/ui/Navbar";
import SectionDivider from "@/components/ui/SectionDivider";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";
import Achievements from "@/sections/Achievements";
import Experience from "@/sections/Experience";
import JourneyInnovation from "@/sections/JourneyInnovation";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Achievements />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <JourneyInnovation />
        <Contact />
      </main>
    </>
  );
}
