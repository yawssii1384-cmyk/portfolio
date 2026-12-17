import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import JsonLd from "@/components/ui/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { homeSchema } from "@/lib/structuredData";

export const metadata = buildMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeSchema()} />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Certifications />
      <Contact />
    </>
  );
}
