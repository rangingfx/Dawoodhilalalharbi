/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Search, Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { COMPANY_PROFILE, SERVICES_DATA, BLOG_DATA } from '../data';

interface NavbarProps {
  currentHash: string;
}

export default function Navbar({ currentHash }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ type: string; title: string; link: string }[]>([]);
  const [activeLang, setActiveLang] = useState<'EN' | 'AR'>('EN');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync menu state with hash navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
  }, [currentHash]);

  // Handle Dynamic Global Search Filtering
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const results: { type: string; title: string; link: string }[] = [];

    // Search services
    SERVICES_DATA.forEach(s => {
      if (s.title.toLowerCase().includes(query) || s.shortDesc.toLowerCase().includes(query)) {
        results.push({ type: 'Service', title: s.title, link: `#/services?id=${s.id}` });
      }
    });

    // Search blog posts
    BLOG_DATA.forEach(b => {
      if (b.title.toLowerCase().includes(query) || b.excerpt.toLowerCase().includes(query)) {
        results.push({ type: 'Insight / Blog', title: b.title, link: `#/blog/${b.id}` });
      }
    });

    // Hardcoded static sections
    const pages = [
      { title: 'Corporate About details', link: '#/about' },
      { title: 'Project Catalog list', link: '#/projects' },
      { title: 'Industries serviced', link: '#/industries' },
      { title: 'Safety compliance details', link: '#/safety' },
      { title: 'Careers listings', link: '#/careers' },
      { title: 'Contact Saudi HQ Offices', link: '#/contact' }
    ];

    pages.forEach(p => {
      if (p.title.toLowerCase().includes(query)) {
        results.push({ type: 'Company Page', title: p.title, link: p.link });
      }
    });

    setSearchResults(results.slice(0, 5));
  }, [searchQuery]);

  const toggleLanguage = () => {
    const nextLang = activeLang === 'EN' ? 'AR' : 'EN';
    setActiveLang(nextLang);
    alert(
      nextLang === 'AR'
        ? "أهلاً بك. سيتم إطلاق النسخة العربية الكاملة قريباً لدعم نمو المقاولات في المملكة العربية السعودية ٢٠٣٠."
        : "Switching back to English. Arabic localization placeholder triggers successfully!"
    );
  };

  const menuItems = [
    { label: 'Home', hash: '#/' },
    { label: 'About Us', hash: '#/about' },
    { label: 'Services', hash: '#/services' },
    { label: 'Projects', hash: '#/projects' },
    { label: 'Industries', hash: '#/industries' },
    { label: 'Safety & Quality', hash: '#/safety' },
    { label: 'Careers', hash: '#/careers' },
    { label: 'Insights & Blog', hash: '#/blog' },
    { label: 'Contact', hash: '#/contact' }
  ];

  const handleSearchItemClick = (link: string) => {
    setSearchOpen(false);
    setSearchQuery('');
    window.location.hash = link;
  };

  return (
    <>
      {/* Top micro announcement bar */}
      <div className="bg-brand-navy py-1.5 px-6 md:px-12 border-b border-brand-gold/10 text-xs text-slate-300 flex justify-between items-center z-50 relative font-heading">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-pulse"></span>
            Vision 2030 Local Content Classified Contractor
          </span>
          <span className="hidden md:inline text-slate-500">|</span>
          <span className="hidden md:inline">MOMRA First Grade Certified</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="tel:+966506488307" className="hover:text-brand-gold flex items-center gap-1 transition-colors duration-200">
            <Phone className="w-3 h-3 text-brand-gold shrink-0" />
            <span>+966 50 648 8307</span>
          </a>
          <span>Riyadh Office</span>
        </div>
      </div>

      <header
        className={`sticky top-0 w-full z-45 transition-all duration-300 font-heading ${
          scrolled
            ? 'bg-[#050B16]/80 border-b border-white/15 shadow-xl py-3 backdrop-blur-xl'
            : 'bg-[#050B16]/40 border-b border-white/5 py-4 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Elegant Corporate Logo */}
            <a href="#/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 border border-brand-gold/40 flex items-center justify-center bg-brand-navy-light relative rounded overflow-hidden shadow-inner shrink-0 group-hover:border-brand-gold transition-colors duration-300">
                <div className="absolute -inset-1 bg-gradient-to-tr from-brand-gold/10 to-transparent"></div>
                <ShieldCheck className="w-5 h-5 text-brand-gold relative group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-white text-base sm:text-lg font-bold tracking-tight leading-tight uppercase font-heading group-hover:text-brand-gold/90 transition-colors duration-200">
                  DAWOOD HILAL
                </span>
                <span className="text-[10px] text-brand-gold/80 tracking-widest leading-none font-medium text-slate-400">
                  CONTRACTING EST. / مقاولات
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links (Large display layout) */}
            <nav className="hidden xl:flex items-center space-x-6">
              {menuItems.map((item, idx) => {
                const isActive = item.hash === '#/' 
                  ? currentHash === '#/' || currentHash === '' 
                  : currentHash.startsWith(item.hash.split('?')[0]);
                return (
                  <a
                    key={idx}
                    href={item.hash}
                    className={`text-sm tracking-wide font-medium relative py-1 transition-all duration-200 uppercase ${
                      isActive
                        ? 'text-brand-gold font-semibold'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-gold" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Actions Bar (Search overlay, Language & Fast Dial Call button) */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Search trigger */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 border border-brand-gold/10 text-gray-300 hover:text-brand-gold hover:border-brand-gold/40 rounded bg-brand-navy-light transition-all cursor-pointer"
                title="Search website content"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Language switcher */}
              <button
                onClick={toggleLanguage}
                className="text-xs tracking-wider px-3 py-1.5 border border-brand-gold/30 text-brand-gold hover:bg-brand-gold hover:text-brand-navy rounded font-medium transition-all duration-300 uppercase cursor-pointer"
              >
                {activeLang === 'EN' ? 'العربية' : 'English'}
              </button>

              {/* Instant Call Action */}
              <a
                href="#/contact"
                className="bg-brand-gold hover:bg-brand-gold-dark text-brand-navy text-xs font-bold px-4 py-2.5 rounded transition-all flex items-center gap-2 tracking-wide uppercase shadow"
              >
                <span>Request Pricing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Actions Overlay & Hamburger Trigger */}
            <div className="flex items-center lg:hidden space-x-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-gray-300 hover:text-brand-gold"
                title="Search Content"
              >
                <Search className="w-5 h-5" />
              </button>
              
              <button
                onClick={toggleLanguage}
                className="text-[11px] px-2 py-1 border border-brand-gold/20 text-brand-gold rounded"
              >
                {activeLang === 'EN' ? 'عربي' : 'EN'}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-gray-300 hover:text-brand-gold translate-x-1"
                aria-label="Toggle navigation drawer"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Dynamic Search Modal Dialog Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center pt-24 px-4 font-heading">
          <div className="bg-brand-navy border border-brand-gold/30 w-full max-w-lg rounded-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-250">
            <div className="p-4 bg-brand-navy-light flex items-center justify-between border-b border-brand-gold/15">
              <div className="flex items-center gap-2 text-gray-200">
                <Search className="w-5 h-5 text-brand-gold" />
                <span className="font-semibold text-sm">Search Corporate Records</span>
              </div>
              <button
                onClick={() => setSearchOpen(false)}
                className="text-gray-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search civil construction, infrastructure, roads, blogs..."
                className="w-full bg-brand-navy border border-brand-gold/20 rounded p-3 text-white text-sm outline-none focus:border-brand-gold transition"
                autoFocus
              />
              
              {/* Results area */}
              <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
                {searchResults.length > 0 ? (
                  searchResults.map((res, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearchItemClick(res.link)}
                      className="w-full text-left p-3 hover:bg-brand-navy-light rounded border border-transparent hover:border-brand-gold/10 transition-all flex justify-between items-center group cursor-pointer"
                    >
                      <div>
                        <div className="text-[10px] text-brand-gold font-medium uppercase tracking-widest">{res.type}</div>
                        <div className="text-sm text-gray-100 font-medium group-hover:text-brand-gold transition-colors">{res.title}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-brand-gold transition-colors shrink-0" />
                    </button>
                  ))
                ) : searchQuery ? (
                  <div className="text-center py-6 text-gray-500 text-sm">No contracting records match "{searchQuery}"</div>
                ) : (
                  <div className="p-2 space-y-2">
                    <span className="text-[11px] text-slate-500 font-medium uppercase tracking-wider block">Suggested queries:</span>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {['Civil Works', 'Infrastructure Piles', 'NEOM Excavations', 'HSE Policies', 'Blog Updates'].map(item => (
                        <button
                          key={item}
                          onClick={() => setSearchQuery(item)}
                          className="bg-brand-navy-light text-gray-300 hover:text-brand-gold border border-brand-gold/10 px-2.5 py-1 rounded cursor-pointer"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Responsive Mobile Drawer Menu Panel */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[112px] bg-slate-950/85 z-40 lg:hidden overflow-y-auto font-heading border-t border-brand-gold/15">
          <div className="bg-brand-navy px-4 py-6 space-y-3 animate-in slide-in-from-top-4 duration-300">
            {menuItems.map((item, idx) => {
              const isActive = item.hash === '#/' 
                ? currentHash === '#/' || currentHash === '' 
                : currentHash.startsWith(item.hash.split('?')[0]);
              return (
                <a
                  key={idx}
                  href={item.hash}
                  className={`block py-3 px-4 rounded text-base font-semibold tracking-wide uppercase transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-navy-light text-brand-gold border-l-4 border-brand-gold pl-3'
                      : 'text-gray-200 hover:text-brand-gold hover:bg-brand-navy-light'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            
            <div className="pt-6 border-t border-brand-gold/10 flex flex-col gap-4 px-4 text-center">
              <a
                href="tel:+966506488307"
                className="border border-brand-gold/40 text-brand-gold hover:bg-brand-gold/5 py-3 rounded text-sm font-semibold tracking-wide uppercase flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Main Office</span>
              </a>
              <a
                href="#/contact"
                className="bg-brand-gold hover:bg-brand-gold-dark text-brand-navy py-3 rounded text-sm font-bold tracking-wide uppercase shadow"
              >
                Let's Partner Up
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
