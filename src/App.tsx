import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ValueMarquee } from './components/ValueMarquee';
import { Services } from './components/Services';
import { SolutionsImpact } from './components/SolutionsImpact';
import { ProcessSection } from './components/ProcessSection';
import { SocialGridSection } from './components/SocialGridSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-black focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
      >
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="contenido-principal" className="flex-1">
        <Hero />
        <ValueMarquee />
        <Services />
        <SolutionsImpact />
        <ProcessSection />
        <SocialGridSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
