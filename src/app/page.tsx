import Navbar from "@/components/layout/navbar";
import Loader from "@/components/layout/loader";

import Hero from "./sections/hero";
import About from "./sections/about";
import Projects from "./sections/projects";
import Skills from "./sections/skills";
import Contact from "./sections/contact";

import PageTransition from "@/components/animations/page-transition";

export default function Home() {
  return (
    <PageTransition>

      <main>

        <Loader />

        <Navbar />

        <Hero />

        <About />

        <Projects />

        <Skills />

        <Contact />

      </main>

    </PageTransition>
  );
}