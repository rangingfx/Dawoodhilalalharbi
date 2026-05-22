/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { INDUSTRIES_DATA } from '../data';
import Breadcrumbs from '../components/Breadcrumbs';
import IconResolver from '../components/IconResolver';
import { ArrowRight, CheckCircle } from 'lucide-react';

interface IndustriesViewProps {
  onNavigate: (hash: string) => void;
}

export default function IndustriesView({ onNavigate }: IndustriesViewProps) {
  const clientsList = [
    { label: "Saudi Aramco Contractors Network", location: "Dammam" },
    { label: "Ministry of Municipal and Rural Affairs (MOMRA)", location: "Riyadh" },
    { label: "National Water Company (NWC) Approved Network", location: "Western Province" },
    { label: "Royal Commission for Jubail & Yanbu builders", location: "Jubail" },
    { label: "Dar Al Arkan Real Estate Developers", location: "Riyadh" },
    { label: "King Abdullah Port Logistics Partners", location: "Rabigh" }
  ];

  return (
    <div className="bg-transparent min-h-screen text-slate-200 font-sans">
      
      {/* Visual Subpage Banner */}
      <div className="bg-[#050B16]/60 pt-16 pb-12 relative overflow-hidden text-center text-white border-b border-white/5 backdrop-blur-md">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop"
            alt="Saudi industrial plant refinery system"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#050B16]/80"></div>
        </div>
        <div className="relative z-10 space-y-3">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
            Saudi Market Segments
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            INDUSTRIES WE SERVICE
          </h1>
          <p className="text-xs text-slate-300 max-w-xl mx-auto uppercase tracking-wide">
            Casting structural longevity across public and private sectors
          </p>
        </div>
      </div>

      <Breadcrumbs paths={[{ label: "Sectors Served" }]} />

      {/* 1. Detail on Key Verticals served */}
      <section className="py-16 bg-transparent border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs text-brand-gold font-bold uppercase tracking-widest font-heading mb-1 block">
              Sectors of Operation
            </h2>
            <p className="text-3xl font-extrabold text-white font-heading uppercase">
              SUPPORTING THE GULF'S MASSIVE INDUSTRIAL SCALE
            </p>
            <div className="h-1 w-12 bg-brand-gold mx-auto mt-4 rounded"></div>
            <p className="text-xs text-slate-350 mt-4 leading-relaxed font-light">
              Our massive machinery asset pool and specialized crew training allow us to mobilization on projects within multiple distinct sectors simultaneously:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {INDUSTRIES_DATA.map((industry, index) => (
              <div
                key={index}
                className="glass-panel border border-white/10 p-6 md:p-8 rounded-xl hover:shadow-lg transition-all duration-300 flex gap-4 md:gap-6 bg-white/5 backdrop-blur-md hover:border-brand-gold/30 hover:scale-[1.01]"
              >
                <div className="p-3.5 bg-[#050B16] border border-white/10 text-brand-gold rounded-lg self-start shrink-0 shadow">
                  <IconResolver name={industry.iconName} className="w-6 h-6 shrink-0" />
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-white text-lg font-bold uppercase tracking-wide font-heading">
                    {industry.title}
                  </h3>
                  <p className="text-xs text-slate-350 leading-relaxed font-light">
                    {industry.description}
                  </p>
                  
                  <div className="flex items-center gap-2 text-[10px] text-brand-gold font-bold uppercase tracking-wider">
                    <span>Rigidity Standard Compliant</span>
                    <span>•</span>
                    <span>HSE Vetted</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 2. Partner entities highlights */}
      <section className="py-16 bg-transparent border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
                Approved Partner Channels
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading uppercase leading-tight">
                WHO WE FREQUENTLY CONTRACT WITH
              </h3>
              <div className="h-1 w-12 bg-brand-gold rounded"></div>
              
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                Our credentials align with major government ministries, private development contractors, and key industrial city regulators. We prioritize strict respect for local standards and environmental guidelines.
              </p>
              
              <button
                onClick={() => onNavigate('#/contact')}
                className="bg-[#C5A059] hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold text-xs uppercase px-6 py-3 rounded transition-all shadow font-heading cursor-pointer"
              >
                Inquire For General Tenders
              </button>
            </div>

            <div className="lg:col-span-7 glass-panel bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl shadow-xl backdrop-blur-xl">
              <span className="text-slate-400 text-[10px] uppercase tracking-widest block mb-4 font-heading font-semibold">
                Approved Client Contexts:
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {clientsList.map((client, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#050B16]/60 border border-white/5 rounded hover:border-[#C5A059]/30 transition-all duration-300 flex items-start gap-2"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white text-xs font-bold leading-tight font-heading uppercase">{client.label}</h4>
                      <span className="text-[9px] text-slate-450 block mt-0.5">{client.location}, KSA</span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-center text-[10px] text-slate-400 mt-6 font-heading">
                All brand references indicate our direct project compliance track records.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
