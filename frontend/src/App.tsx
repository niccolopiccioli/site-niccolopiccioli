import React, { useEffect } from 'react';
import './index.css';
import { ScrollProgress } from './effects/AmbientEffects';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechTicker from './components/TechTicker';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ToTop from './components/ToTop';
import { initSmoothScroll } from './utils/scroll';

const App: React.FC = () => {
  useEffect(() => {
    initSmoothScroll();
  }, []);

  return (
    <LanguageProvider>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <TechTicker />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ToTop />
    </LanguageProvider>
  );
};

export default App;
