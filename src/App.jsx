import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import Services from './components/Services/Services';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Skills from './components/Skills/Skills';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Aurora from './components/common/Aurora';
import CursorGlow from './components/common/CursorGlow';
import ScrollProgress from './components/common/ScrollProgress';
import BackToTop from './components/common/BackToTop';
import Marquee from './components/common/Marquee';
import { marqueeItems } from './data/content';
import './index.css';

function App() {
  return (
    <>
      <Aurora />
      <CursorGlow />
      <ScrollProgress />

      <div className="app-container">
        <Navbar />
        <main>
          <Hero />
          <Marquee items={marqueeItems} speed={46} />
          <Stats />
          <Services />
          <Projects />
          <Experience />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>

      <BackToTop />
    </>
  );
}

export default App;
