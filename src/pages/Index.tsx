import { Suspense, useEffect, useState } from 'react';
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Journey from '@/components/Journey';
import Contact from '@/components/Contact';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import BackToTop from '@/components/BackToTop';
import CertificationsSkeleton from '@/components/CertificationsSkeleton';
import SectionHeading from '@/components/SectionHeading';
import { SECTION_LABELS } from '@/config/navigation';
import { useSectionHashScroll } from '@/hooks/useSectionNavigation';

import Projects from '@/components/Projects';
import { CertificationsLazy } from '@/components/Certifications.lazy';

const Index = () => {
  useSectionHashScroll();
  // Match the build-time credentials placeholder on the first client render.
  const [clientReady, setClientReady] = useState(false);
  useEffect(() => setClientReady(true), []);

  return (
    <>
      <SEOHead />
      <BackToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground"
      >
        Skip to main content
      </a>
      <div className="min-h-screen bg-transparent text-foreground custom-scrollbar relative z-10">
        <Navigation />
        <main
          role="main"
          aria-label="Main content"
          id="main-content"
          tabIndex={-1}
          className="section-anchor"
        >
          <Hero />
          <Skills />
          <Journey />
          <Projects />
          <section id="certifications" className="section-shell section-anchor px-4">
            <SectionHeading
              className="mb-12"
              label="Credentials"
              title={SECTION_LABELS.certifications}
              description="Professional certificates and formal education behind the work."
            />
            {clientReady ? (
              <Suspense fallback={<CertificationsSkeleton />}>
                <CertificationsLazy />
              </Suspense>
            ) : (
              <CertificationsSkeleton />
            )}
          </section>
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Index;
