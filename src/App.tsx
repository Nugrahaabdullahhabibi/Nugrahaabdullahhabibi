import { useEffect, useState } from 'react';
import type { PortfolioItem } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { TechStackDiagram } from './components/TechStackDiagram';
import { SelectedWorks } from './components/SelectedWorks';
import { ContactFooter } from './components/ContactFooter';
import { ProjectModal } from './components/ProjectModal';

export default function App() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    let ogUrl = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]',
    );
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalUrl);
  }, []);

  return (
    <div className="min-h-screen text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <TechStackDiagram />
        <SelectedWorks onSelectItem={setSelectedItem} />
      </main>
      <ContactFooter />
      <ProjectModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
