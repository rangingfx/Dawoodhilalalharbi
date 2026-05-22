/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { SERVICES_DATA, PROJECTS_DATA } from '../data';
import Breadcrumbs from '../components/Breadcrumbs';
import IconResolver from '../components/IconResolver';
import { CheckCircle, Clock, ChevronRight, ArrowRight, ShieldAlert, FileText, Send } from 'lucide-react';

interface ServicesViewProps {
  currentUrl: string;
  onNavigate: (hash: string) => void;
}

export default function ServicesView({ currentUrl, onNavigate }: ServicesViewProps) {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);

  // Parse direct hash query parameter like '#/services?id=earth-works'
  useEffect(() => {
    const parseHashQuery = () => {
      const hash = window.location.hash;
      if (hash.includes('?')) {
        const queryStr = hash.split('?')[1];
        const params = new URLSearchParams(queryStr);
        const serviceId = params.get('id');
        if (serviceId && SERVICES_DATA.some(s => s.id === serviceId)) {
          setActiveServiceId(serviceId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }
      setActiveServiceId(null);
    };

    parseHashQuery();
    window.addEventListener('hashchange', parseHashQuery);
    return () => window.removeEventListener('hashchange', parseHashQuery);
  }, [currentUrl]);

  const selectService = (id: string) => {
    window.location.hash = `#/services?id=${id}`;
  };

  const handleBackToAll = () => {
    window.location.hash = '#/services';
  };

  // Find currently active service details if selected
  const activeService = SERVICES_DATA.find(s => s.id === activeServiceId);

  // Load related projects based on active service category match
  const relatedProjects = activeService
    ? PROJECTS_DATA.filter(p => p.category === activeService.id.split('-')[0] || p.category.includes(activeService.id.split('-')[0]))
    : [];

  return (
    <div className="bg-transparent min-h-screen text-slate-200 font-sans">
      
      {/* Dynamic Jumbotron Title Block */}
      <div className="bg-[#050B16]/60 pt-16 pb-12 relative overflow-hidden text-center text-white border-b border-white/5 backdrop-blur-md">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop"
            alt="Saudi industrial steel engineering"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#050B16]/80"></div>
        </div>
        <div className="relative z-10 space-y-3">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
            {activeService ? `Service Specialization` : `Corporate Capacity`}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {activeService ? activeService.title : "OUR SPECIALIZED CONTRACTING SERVICES"}
          </h1>
          <p className="text-xs text-slate-300 max-w-xl mx-auto uppercase tracking-wide">
            {activeService ? activeService.category : "10 Key Verticals with Certified Safety Formats"}
          </p>
        </div>
      </div>

      <Breadcrumbs
        paths={
          activeService
            ? [{ label: "All Services", hash: "#/services" }, { label: activeService.title }]
            : [{ label: "Services Catalog" }]
        }
      />

      {activeService ? (
        /* ----- A. SPECIALIZED SINGLE SERVICE DEEP DIVE VIEW ----- */
        <section className="py-12 bg-transparent border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <button
              onClick={handleBackToAll}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white border border-white/10 hover:border-brand-gold px-4 py-2 rounded mb-8 uppercase transition cursor-pointer bg-white/5 backdrop-blur-sm"
            >
              <span>← Back to All 10 Services</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Left Side: Long Description, Core Advantages, Timeline Grid */}
              <div className="lg:col-span-8 space-y-10">
                
                {/* Hero Illustration */}
                <div className="h-72 md:h-96 rounded-2xl overflow-hidden relative shadow-md">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>

                {/* Long copy */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white font-heading uppercase">
                    Technical Scope & Capabilities
                  </h3>
                  <div className="h-1 w-12 bg-brand-gold rounded"></div>
                  <p className="text-sm text-slate-300 leading-relaxed font-light">
                    {activeService.longDesc}
                  </p>
                </div>

                {/* Benefits lists */}
                <div className="glass-panel rounded-xl p-6 md:p-8 space-y-4 shadow-inner bg-[#050B16]/30 backdrop-blur-md">
                  <h4 className="text-white font-bold text-base uppercase tracking-wide font-heading">
                    Key Contracting Benefits
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeService.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-300 leading-tight">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sub-Highlights Block */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {activeService.highlights.map((hil, hIdx) => (
                    <div key={hIdx} className="glass-panel rounded-lg p-4 text-center bg-white/5">
                      <div className="text-[10px] text-brand-gold font-bold uppercase tracking-widest leading-none mb-2">Requirement Protocol</div>
                      <p className="text-[11px] text-slate-300 leading-snug font-medium">{hil}</p>
                    </div>
                  ))}
                </div>

                {/* Structured Process Timeline Graphic */}
                <div className="space-y-6">
                  <h4 className="text-white font-bold text-base uppercase tracking-wide font-heading">
                    Technical Execution Timeline
                  </h4>
                  
                  <div className="border-l-2 border-white/10 pl-6 space-y-6 relative">
                    {activeService.process.map((step, sIdx) => (
                      <div key={sIdx} className="relative group">
                        <div className="absolute -left-9 top-0.5 w-6 h-6 bg-[#050B16] text-[#C5A059] rounded-full flex items-center justify-center text-[10px] font-black border border-white/10 shadow">
                          0{sIdx + 1}
                        </div>
                        <div>
                          <span className="text-xs font-bold text-white block font-heading uppercase">{step.split(':')[0]}</span>
                          <span className="text-xs text-slate-400 block leading-relaxed mt-0.5">
                            {step.split(':')[1] || "Preparatory technical coordination under approved municipal permits."}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Side Sticky RFP proposal Form & Fast Navigation Index */}
              <div className="lg:col-span-4 space-y-8">
                
                {/* 1. Fast Specialization Index Sidebar Links */}
                <div className="glass-panel rounded-xl p-5 bg-[#050B16]/60 text-white shadow-xl">
                  <h4 className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading mb-4">
                    Other Specializations
                  </h4>
                  <div className="space-y-2">
                    {SERVICES_DATA.map(s => (
                      <button
                        key={s.id}
                        onClick={() => selectService(s.id)}
                        className={`w-full text-left font-heading text-xs uppercase px-3.5 py-2.5 rounded border transition-all flex justify-between items-center group cursor-pointer ${
                          s.id === activeServiceId
                            ? 'bg-[#C5A059] text-brand-navy border-[#C5A059] font-bold'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:text-brand-gold hover:border-brand-gold/30'
                        }`}
                      >
                        <span className="truncate pr-2">{s.title}</span>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-1 transition-transform" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Single Service Dynamic RFP Submitter Box */}
                <div className="glass-panel rounded-xl p-6 shadow-xl relative overflow-hidden bg-white/5">
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-brand-gold"></div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white">
                      <FileText className="w-5 h-5 text-brand-gold" />
                      <h4 className="font-bold text-sm uppercase tracking-wide font-heading">Quote Bid Estimator</h4>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      Need specialized pricing for <strong>{activeService.title}</strong>? Input your basic parameters for a response from our estimating office within 24 hours.
                    </p>

                    <form onSubmit={(e) => { e.preventDefault(); alert("Inquiry submitted successfully! Our estimating division will mobilize layout files shortly."); }} className="space-y-3 pt-2 text-xs">
                      <div>
                        <label className="text-[10px] text-slate-300 uppercase font-semibold block mb-1">Company Entity *</label>
                        <input type="text" required placeholder="e.g. Aramco Subcontractor, Real Estate Group" className="w-full bg-[#050B16]/50 border border-white/15 text-white rounded p-2 outline-none focus:border-brand-gold" />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-300 uppercase font-semibold block mb-1">Estimated Tender Volume *</label>
                        <select required className="w-full bg-[#050B16]/50 border border-white/15 text-white rounded p-2 outline-none focus:border-brand-gold">
                          <option className="bg-[#050B16]">Below SAR 500,000</option>
                          <option className="bg-[#050B16]">SAR 500,000 - SAR 2,000,000</option>
                          <option className="bg-[#050B16]">SAR 2,000,000 - SAR 10,000,000</option>
                          <option className="bg-[#050B16]">Above SAR 10,000,000</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-300 uppercase font-semibold block mb-1">Tender Specifications & Notes</label>
                        <textarea rows={3} placeholder="Please outline site location, aggregate base counts, or general structural pile depths..." className="w-full bg-[#050B16]/50 border border-white/15 text-white rounded p-2 outline-none focus:border-brand-gold resize-none" />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold text-[11px] uppercase tracking-wider py-3.5 rounded transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send RFP Quote</span>
                      </button>
                    </form>
                  </div>
                </div>

                {/* 3. Related Projects Showcase Panel */}
                {relatedProjects.length > 0 && (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-4 backdrop-blur-sm">
                    <h5 className="text-brand-gold font-bold text-xs uppercase tracking-wide font-heading border-b border-white/5 pb-2">
                      Recent Related Projects
                    </h5>
                    <div className="space-y-3">
                      {relatedProjects.slice(0, 2).map(p => (
                        <button
                          key={p.id}
                          onClick={() => onNavigate(`#/projects?id=${p.id}`)}
                          className="w-full text-left flex gap-3 items-center group cursor-pointer"
                        >
                          <img src={p.image} alt={p.title} className="w-12 h-12 object-cover rounded opacity-80 group-hover:opacity-100 transition shrink-0" />
                          <div>
                            <span className="text-[11px] text-white hover:text-brand-gold font-semibold group-hover:text-brand-gold transition leading-tight line-clamp-1 uppercase font-heading">{p.title}</span>
                            <span className="text-[9px] text-slate-400 block">{p.location}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              </div>

            </div>

          </div>
        </section>
      ) : (
        /* ----- B. ALL PORTFOLIO SERVICES CAPABILITY GRID ----- */
        <section className="py-20 bg-transparent border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading mb-2">
                Turnkey Logistics catalog
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading uppercase">
                EXPLORE OUR 10 CORE SPECIALIZED VERTICALS
              </h2>
              <div className="h-1 w-16 bg-brand-gold mx-auto mt-4 rounded"></div>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed font-light">
                Every service listing below represents a core focus of Dawood Hilal General Contracting. Click any specialization card to load its detailed structural specs, process maps, and related projects.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES_DATA.map((service, index) => (
                <div
                  key={service.id}
                  className="glass-panel rounded-xl overflow-hidden hover:shadow-xl hover:border-brand-gold/30 transition-all duration-300 flex flex-col justify-between group bg-white/5 backdrop-blur-md"
                >
                  <div>
                    <div className="h-44 overflow-hidden relative">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <span className="absolute bottom-3 left-3 bg-brand-gold text-brand-navy text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded">
                        {service.category}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 bg-[#050B16] border border-white/10 text-brand-gold rounded shrink-0 shadow">
                          <IconResolver name={service.iconName} className="w-4 h-4" />
                        </div>
                        <h3 className="text-white text-md font-bold uppercase font-heading group-hover:text-brand-gold transition-colors">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed font-light line-clamp-3">
                        {service.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <button
                      onClick={() => selectService(service.id)}
                      className="inline-flex items-center gap-2 text-xs font-bold text-brand-gold group-hover:text-white uppercase tracking-wide transition-colors cursor-pointer"
                    >
                      <span>Load Full Details</span>
                      <ChevronRight className="w-4 h-4 shrink-0 transition-all group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

    </div>
  );
}
