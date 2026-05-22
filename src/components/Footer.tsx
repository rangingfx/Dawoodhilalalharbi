/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Clock, ArrowRight, ShieldCheck, Linkedin, ArrowUp } from 'lucide-react';
import { COMPANY_PROFILE } from '../data';

export default function Footer() {
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    setSubscribed(true);
    setNewsEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 5000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050B16]/95 border-t border-white/10 text-slate-300 pt-16 pb-8 relative overflow-hidden font-heading">
      {/* Decorative Golden Ambient Light Source inside Footer */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper Layer: Contact Highlights + Newsletter Subscription Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12 border-b border-white/10">
          
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 border border-white/20 flex items-center justify-center bg-white/5 rounded shadow">
                <ShieldCheck className="w-5 h-5 text-brand-gold" />
              </div>
              <div>
                <span className="text-white text-md font-bold uppercase tracking-tight leading-none block">
                  DAWOOD HILAL
                </span>
                <span className="text-[10px] text-brand-gold font-medium tracking-widest block">
                  CONTRACTING EST. / مقاولات
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Saudi Arabia's Grade 1 classified civil works, infrastructure systems, and turnkey heavy engineering contracting firm since 2011.
            </p>
          </div>

          <div className="lg:col-span-2 glass-panel p-6 rounded-lg shadow-lg">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-2">
              Subscribe to Saudi Industrial Insights
            </h4>
            <p className="text-xs text-slate-400 mb-4 tracking-wide">
              Receive periodic corporate updates, municipal announcements, heavy plant availabilities, and Vision 2030 development briefings.
            </p>
            
            {subscribed ? (
              <div className="bg-brand-navy-light/80 border border-brand-gold/30 text-brand-gold text-xs px-4 py-3 rounded font-medium animate-pulse animate-in fade-in">
                ✓ Thank you. Your email has been added to our corporate distribution database.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-grow">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={newsEmail}
                    onChange={e => setNewsEmail(e.target.value)}
                    placeholder="Enter your corporate email address"
                    className="w-full bg-[#050B16] border border-white/10 rounded pl-9 pr-4 py-2.5 text-xs text-white outline-none focus:border-brand-gold transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-brand-gold hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold text-xs uppercase px-5 py-2.5 rounded transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Join List</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Middle Layer: Mega Links Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          
          {/* Column 1: Core Operations Links */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider border-l-2 border-brand-gold pl-2 mb-4">
              Core Contracting Pages
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#/" className="hover:text-brand-gold transition duration-200 block py-0.5">
                  Corporate Main Home
                </a>
              </li>
              <li>
                <a href="#/about" className="hover:text-brand-gold transition duration-200 block py-0.5">
                  About Group & Heritage
                </a>
              </li>
              <li>
                <a href="#/services" className="hover:text-brand-gold transition duration-200 block py-0.5">
                  Services Catalog List
                </a>
              </li>
              <li>
                <a href="#/projects" className="hover:text-brand-gold transition duration-200 block py-0.5">
                  Saudi Projects Gallery
                </a>
              </li>
              <li>
                <a href="#/industries" className="hover:text-brand-gold transition duration-200 block py-0.5">
                  Key Industrial Verticals
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Governance & Compliance */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider border-l-2 border-brand-gold pl-2 mb-4">
              Safety & Governance
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#/safety" className="hover:text-brand-gold transition duration-200 block py-0.5">
                  Occupational HSE Policy
                </a>
              </li>
              <li>
                <a href="#/careers" className="hover:text-brand-gold transition duration-200 block py-0.5">
                  Saudi National Careers
                </a>
              </li>
              <li>
                <a href="#/blog" className="hover:text-brand-gold transition duration-200 block py-0.5">
                  Blogs & Research Insights
                </a>
              </li>
              <li>
                <a href="#/privacy" className="hover:text-brand-gold transition duration-200 block py-0.5">
                  Data Protection & Privacy
                </a>
              </li>
              <li>
                <a href="#/terms" className="hover:text-brand-gold transition duration-200 block py-0.5">
                  Terms of General Use
                </a>
              </li>
              <li>
                <a href="#/certificates" className="hover:text-[#C5A059] text-brand-gold font-semibold transition duration-200 block py-0.5">
                  Registry & Certificates
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Headquarters Offices */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider border-l-2 border-brand-gold pl-2 mb-4">
              Headquarters (Riyadh)
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>{COMPANY_PROFILE.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <span>{COMPANY_PROFILE.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <span className="break-all">{COMPANY_PROFILE.email}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>{COMPANY_PROFILE.hours}</span>
              </p>
            </div>
          </div>

          {/* Column 4: Saudi Vision 2030 + Certification Badges */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider border-l-2 border-brand-gold pl-2 mb-4">
              Approved Classifications
            </h4>
            
            <div className="space-y-2 bg-white/5 p-3.5 border border-white/10 rounded-lg backdrop-blur-md">
              <div className="text-[10px] text-brand-gold font-semibold uppercase tracking-widest">Vision 2030 Align</div>
              <p className="text-[11px] text-slate-400 leading-tight">
                Proud sponsor of structural localization goals, infrastructure modernization, and deep Saudization talent schemes.
              </p>
              {/* Localized Vision 2030 aesthetic representation */}
              <div className="border border-[#C5A059]/20 text-[#C5A059] font-extrabold text-sm py-1.5 text-center bg-[#050B16] rounded tracking-widest leading-none">
                VISION رؤية
                <div className="text-[9px] tracking-normal font-sans font-medium text-slate-300">2030</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['ISO 9001', 'ISO 45001', 'ISO 14001', 'MOMRA G1'].map(tag => (
                <span
                  key={tag}
                  className="bg-white/5 border border-white/10 text-brand-gold text-[10px] font-semibold tracking-wider px-2 py-1 rounded backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Layer: Credits & Disclaimers block */}
        <div className="pt-8 mt-4 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} {COMPANY_PROFILE.name} All Rights Reserved. Fully authorized corporate website.
          </div>
          <div className="flex items-center gap-4">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition text-slate-400">
              <Linkedin className="w-4 h-4" />
            </a>
            <span className="text-slate-700">|</span>
            <span className="text-slate-400">
              Domain: <span className="text-slate-300 font-semibold">{COMPANY_PROFILE.domain}</span>
            </span>
            <span className="text-slate-700">|</span>
            <button
              onClick={scrollToTop}
              className="bg-[#112240] border border-brand-gold/15 p-2 rounded text-brand-gold hover:bg-brand-gold hover:text-brand-navy transition-all shrink-0 cursor-pointer"
              title="Scroll to Top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
