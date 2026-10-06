import { useCallback, useEffect, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import TopNavBar from './components/TopNavBar';
import HeroSection from './components/HeroSection';
import OccasionsMarquee from './components/OccasionsMarquee';
import StageShowcase from './components/StageShowcase';
import ServicesBento from './components/ServicesBento';
import ChariotFeature from './components/ChariotFeature';
import ScrollProgress from './components/ScrollProgress';
import RentalProcess from './components/RentalProcess';
import ProcessFilm from './components/ProcessFilm';
import HeritageGallery from './components/HeritageGallery';
import InquirySection from './components/InquirySection';
import EnquiryBar from './components/EnquiryBar';
import Footer from './components/Footer';
import AmbientBackdrop from './components/AmbientBackdrop';
import CurtainIntro from './components/CurtainIntro';
import { startSmoothScroll, stopSmoothScroll } from './lib/smoothScroll';

// Elements marked with data-nav="<link id>" drive the nav highlight; an empty value (the hero) clears it.
const READING_LINE = 0.4;

function sectionAtReadingLine() {
  const line = window.innerHeight * READING_LINE;
  for (const el of document.querySelectorAll('[data-nav]')) {
    const r = el.getBoundingClientRect();
    if (r.top <= line && r.bottom > line) return el.dataset.nav;
  }
  return '';
}

export default function App() {
  const [activeSection, setActiveSection] = useState('');
  // Items the visitor has added to their enquiry from the stage and rental sections.
  const [picked, setPicked] = useState([]);

  useEffect(() => {
    startSmoothScroll();
    return stopSmoothScroll;
  }, []);

  // The nav highlights whichever section crosses a line 40% down the screen, in both scroll directions.
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', () => setActiveSection(sectionAtReadingLine()));
  useEffect(() => {
    setActiveSection(sectionAtReadingLine());
  }, []);

  const togglePick = useCallback((label) => {
    setPicked((prev) => (prev.includes(label) ? prev.filter((p) => p !== label) : [...prev, label]));
  }, []);

  return (
    <div className="grain min-h-[100dvh] overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-overlay focus:rounded-full focus:bg-bone focus:px-5 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>

      <CurtainIntro />
      <AmbientBackdrop />
      <ScrollProgress />
      <TopNavBar activeSection={activeSection} />

      <main id="main">
        <HeroSection />
        <OccasionsMarquee />
        <StageShowcase picked={picked} togglePick={togglePick} />
        <ServicesBento picked={picked} togglePick={togglePick} />
        <ChariotFeature picked={picked} togglePick={togglePick} />
        <RentalProcess />
        <ProcessFilm />
        <HeritageGallery />
        <InquirySection picked={picked} togglePick={togglePick} clearPicked={() => setPicked([])} />
      </main>

      <Footer />
      <EnquiryBar count={picked.length} hidden={activeSection === 'contact'} />
    </div>
  );
}
