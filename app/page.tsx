import Background from "@/components/background/Background";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/hero/Hero";
import Skills from "@/components/sections/skills/Skills";
import Projects from "@/components/sections/projects/Projects";
import About from "@/components/sections/about/About";
import Contact from "@/components/sections/contact/Contact";

/** One-page portfolio. Section order here must match `navSections` in data/site.ts. */
export default function Home() {
  return (
    <>
      <Background />
      <Nav />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
