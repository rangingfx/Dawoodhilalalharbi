/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

// Common Components Imports
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppCTA from './components/WhatsAppCTA';
import CookieConsent from './components/CookieConsent';
import SalePrompt from './components/SalePrompt';

// Views Imports
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import ServicesView from './views/ServicesView';
import ProjectsView from './views/ProjectsView';
import IndustriesView from './views/IndustriesView';
import SafetyView from './views/SafetyView';
import CareersView from './views/CareersView';
import BlogView from './views/BlogView';
import ContactView from './views/ContactView';
import LegalViews from './views/LegalViews';
import NotFoundView from './views/NotFoundView';

function AppContent() {
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#/');
  const { lang } = useLanguage();

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update dynamic document titles and descriptions depending on current views and language
  useEffect(() => {
    const path = currentHash.split('?')[0];
    let title = lang === 'ar'
      ? "مؤسسة داود هلال الحربي للمقاولات | مقاولات مدنية وبنية تحتية"
      : "Dawood Hilal Contracting Est. | Premium KSA Civil & Concrete Contractor";
    let desc = lang === 'ar'
      ? "مؤسسة داود هلال الحربي للمقاولات العامة - مقاول مصنف درجة أولى للمشاريع المدنية والبنية التحتية والطرق وتأجير المعدات الثقيلة في المملكة العربية السعودية."
      : "Grade 1 classified civil construction, infrastructure utility layout, road asphalt paving, and heavy logistics plant fleet in Saudi Arabia. Partner for Vision 2030.";

    if (lang === 'en') {
      switch (path) {
        case '#/':
        case '':
          title = "Dawood Hilal Contracting Est. | Premium Saudi Civil Contractor";
          break;
        case '#/about':
          title = "About Us | Dawood Hilal General Contracting Est.";
          desc = "Discover our 15+ years contracting heritage, corporate leadership address, ISO 45001 safety guidelines, and Saudi Vision 2030 alignment.";
          break;
        case '#/services':
          title = "Contracting Services Catalog | Dawood Hilal General Contracting";
          desc = "Full turnkey solutions including civil structures, MEP chillers systems, industrial bases, earthworks grading, and heavy plant renting.";
          break;
        case '#/projects':
          title = "Major Signature Projects in KSA | Dawood Hilal Contracting";
          desc = "Browse our major civil, utility infrastructure, and highway paving handovers in Riyadh, Jubail, Jeddah, and NEOM.";
          break;
        case '#/industries':
          title = "Sectors & Industries We Service | Dawood Hilal Contracting";
          desc = "Learn about our compliance layouts supporting petrochemical cities, public transport ministries, real estate developers, and coastal logistics bases.";
          break;
        case '#/safety':
          title = "Safety (HSE) & Quality Systems | Dawood Hilal Contracting";
          desc = "We maintain an audited safety index with 4.2 million safe man-hours and zero LOST Time Injury (LTI) record since 2011.";
          break;
        case '#/careers':
          title = "Saudi National Careers | Join Dawood Hilal Group";
          desc = "Submit your Saudi Council ID or NEBOSH credentials directly into our active HR recruitment database for site civil engineering openings.";
          break;
        case '#/blog':
          title = "Engineering Insights & Industry Blog | Dawood Hilal";
          desc = "Read strategic research tutorials on specialized summer concrete pouring, BIM integrations, and Vision 2030 development plans.";
          break;
        case '#/contact':
          title = "Contact KSA Offices | Dawood Hilal General Contracting";
          desc = "Liaise with our Riyadh headquarters or Jeddah estimating branches. Submit your bidding layouts to receive a rapid pricing estimate within 24 hours.";
          break;
        case '#/privacy':
          title = "Privacy & Data Protection | Dawood Hilal Contracting";
          break;
        case '#/terms':
          title = "Terms & Conditions of Portal Use | Dawood Hilal Contracting";
          break;
        case '#/certificates':
          title = "Registry & Certificates | Dawood Hilal Contracting";
          break;
      }
    }

    document.title = title;

    const metaDescTag = document.querySelector('meta[name="description"]');
    if (metaDescTag) {
      metaDescTag.setAttribute('content', desc);
    } else {
      const meta = document.createElement('meta');
      meta.name = "description";
      meta.content = desc;
      document.head.appendChild(meta);
    }
  }, [currentHash, lang]);

  const handleNavigate = (hash: string) => {
    window.location.hash = hash;
  };

  const renderActiveView = () => {
    const path = currentHash.split('?')[0];

    switch (path) {
      case '#/':
      case '':
        return <HomeView onNavigate={handleNavigate} />;
      case '#/about':
        return <AboutView onNavigate={handleNavigate} />;
      case '#/services':
        return <ServicesView currentUrl={currentHash} onNavigate={handleNavigate} />;
      case '#/projects':
        return <ProjectsView currentUrl={currentHash} onNavigate={handleNavigate} />;
      case '#/industries':
        return <IndustriesView onNavigate={handleNavigate} />;
      case '#/safety':
        return <SafetyView />;
      case '#/careers':
        return <CareersView />;
      case '#/blog':
        return <BlogView currentUrl={currentHash} onNavigate={handleNavigate} />;
      case '#/contact':
        return <ContactView />;
      case '#/privacy':
        return <LegalViews initialTab="privacy" />;
      case '#/terms':
        return <LegalViews initialTab="terms" />;
      case '#/certificates':
        return <LegalViews initialTab="certificates" />;
      default:
        if (currentHash.startsWith('#/blog/')) {
          return <BlogView currentUrl={currentHash} onNavigate={handleNavigate} />;
        }
        return <NotFoundView onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-brand-blue font-sans selection:bg-brand-green selection:text-white relative overflow-x-hidden">
      {/* Background Ambient Glow */}
      <div className="fixed top-[-120px] right-[-120px] w-[520px] h-[520px] bg-sky-200/35 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-120px] left-[-120px] w-[420px] h-[420px] bg-emerald-200/30 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar currentHash={currentHash} />

        <main className="flex-grow">
          {renderActiveView()}
        </main>

        <Footer />
      </div>

      <WhatsAppCTA />
      <CookieConsent />
      <SalePrompt />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
