import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import Experience from '../components/Experience';
import Education from '../components/Education';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Education />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </>
  );
}
