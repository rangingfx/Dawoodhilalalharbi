/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Breadcrumbs from '../components/Breadcrumbs';
import { ShieldCheck, Flame, Shield, Award, CheckCircle, Activity, Play, FileText } from 'lucide-react';

export default function SafetyView() {
  const safetyPillars = [
    {
      title: "Daily Toolbox safety Briefings",
      desc: "Every day at the site starts with a dynamic safety session matching the day's challenges. We discuss deep excavation shoring layouts, safety around big cranes, and hot-weather concrete pouring.",
      icon: Activity
    },
    {
      title: "Strict Permit-to-Work (PTW) System",
      desc: "High-risk structural activities like crane lifting, confined spaces, electrical cabling, and deep sand trenching require written approvals from our HSE leads.",
      icon: ShieldCheck
    },
    {
      title: "Environmental Care",
      desc: "Our ISO 14001:2015 processes ensure appropriate handling of chemical assets, proper concrete washing, and minimal dust disturbance near residential grids.",
      icon: Flame
    }
  ];

  const gearChecklist = [
    { item: "ANSI Z89.1 Hard Hats", description: "Color-coded with reflective bands for distinct visible hierarchy on and off the site." },
    { item: "High-visibility vests", description: "Class 2 reflective vests required for clear safety and identification in active machinery grids." },
    { block: "Steel-toe footwear", description: "Full steel-toe leather boots offering foot safety from standard physical hazards." },
    { item: "Safety eyewear & ear plugs", description: "Protective equipment for high-noise and metal-cutting site operations." }
  ];

  return (
    <div className="bg-transparent min-h-screen text-slate-200 font-sans">
      
      {/* Visual Subpage Banner */}
      <div className="bg-[#050B16]/60 pt-16 pb-12 relative overflow-hidden text-center text-white border-b border-white/5 backdrop-blur-md">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop"
            alt="Safety inspection of heavy equipment operator"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#050B16]/80"></div>
        </div>
        <div className="relative z-10 space-y-3">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
            Zero-Accident Philosophy
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            SAFETY & QUALITY STANDARDS
          </h1>
          <p className="text-xs text-slate-300 max-w-xl mx-auto uppercase tracking-wide">
            Our ISO-Certified Management Framework for Saudi Operations
          </p>
        </div>
      </div>

      <Breadcrumbs paths={[{ label: "Safety & Quality" }]} />

      {/* 1. Statistics & Core Commitments */}
      <section className="py-16 bg-transparent border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Big Counter metrics and badges */}
            <div className="lg:col-span-5 glass-panel text-white p-6 md:p-8 rounded-2xl border border-white/10 bg-white/5 relative overflow-hidden shadow-2xl backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="text-center space-y-4">
                <span className="text-brand-gold text-xs font-semibold uppercase tracking-widest font-heading block">
                  Safety Pedigree Score
                </span>
                <div className="text-5xl md:text-6xl font-black font-heading tracking-tight text-white glow-gold">
                  4.2M+
                </div>
                <div className="text-xs text-brand-gold font-bold uppercase tracking-widest font-heading mb-4">
                  SAFE MAN-HOURS COMPLETED
                </div>
                <div className="h-0.5 bg-white/10 w-16 mx-auto"></div>
                <div className="text-xl font-bold font-heading text-white">
                  ZERO LOST-TIME INJURIES (LTI) HISTORY
                </div>
                <p className="text-slate-350 text-xs font-light leading-relaxed">
                  Our system focuses on proactive risk searches to address hazard signs before they can turn into accidents.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-6 text-center text-xs">
                <div className="bg-[#050B16]/60 p-3 rounded border border-white/10 backdrop-blur-sm">
                  <div className="text-brand-gold font-extrabold text-lg leading-none">0.00</div>
                  <div className="text-[9px] text-slate-400 uppercase font-medium mt-1">Incident Rate</div>
                </div>
                <div className="bg-[#050B16]/60 p-3 rounded border border-white/10 backdrop-blur-sm">
                  <div className="text-brand-gold font-extrabold text-lg leading-none">100%</div>
                  <div className="text-[9px] text-slate-400 uppercase font-medium mt-1">HSE Inducted</div>
                </div>
              </div>
            </div>

            {/* Right Column: Detailed HSE Strategy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
                Occupational Safety Guidelines
              </span>
              <h2 className="text-3xl font-extrabold text-white font-heading uppercase leading-tight">
                OUR ACTIVE HEALTH, SAFETY, AND ENVIRONMENTAL PILLARS
              </h2>
              <div className="h-1 w-12 bg-brand-gold rounded"></div>
              
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                At Dawood Hilal General Contracting, safety is a key priority. We understand that general construction, deep trenching, and vertical structural framing carry inherent risks, which we manage closely.
              </p>

              <div className="space-y-4 pt-2">
                {safetyPillars.map((pillar, index) => {
                  const PillarIcon = pillar.icon;
                  return (
                    <div key={index} className="flex gap-4 p-4 border border-white/10 bg-white/5 rounded-lg shadow-sm hover:border-[#C5A059]/40 transition-all backdrop-blur-sm">
                      <div className="p-2.5 bg-[#050B16] border border-white/10 text-[#C5A059] rounded shrink-0 self-start shadow-inner">
                        <PillarIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-xs uppercase tracking-wide font-heading">{pillar.title}</h4>
                        <p className="text-xs text-slate-350 mt-1 leading-relaxed font-light">{pillar.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. On-Site Gear Requirements */}
      <section className="py-16 bg-transparent border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading mb-1 block">
              Site Rules
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading uppercase">
              MANDATORY PHYSICAL GEAR PROTOCOLS
            </h2>
            <div className="h-1 w-12 bg-brand-gold mx-auto mt-3 rounded"></div>
            <p className="text-xs text-slate-400 mt-2">
              Any operative or third-party inspector stepping onto a Dawood Hilal project site must wear complete protective gear.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {gearChecklist.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel border border-white/10 rounded-xl p-5 shadow-sm text-center space-y-3 hover:border-brand-gold/30 transition-all bg-white/5 backdrop-blur-md"
              >
                <div className="w-12 h-12 bg-[#050B16] border border-white/10 text-brand-gold rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-5 h-5" />
                </div>
                <h4 className="text-white font-bold text-xs uppercase tracking-wide font-heading">
                  {item.item || (item as any).block}
                </h4>
                <p className="text-xs text-slate-300 leading-normal font-light">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Safety QA Document Download Banner */}
      <section className="bg-transparent py-12 text-white relative overflow-hidden border-t border-white/5">
        {/* Subtle decorative gold light */}
        <div className="absolute left-1/2 top-1/2 w-80 h-80 bg-[#C5A059]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-4 text-center space-y-4 relative z-10">
          <h3 className="text-xs text-brand-gold font-bold uppercase tracking-widest font-heading">
            Audit Documentation
          </h3>
          <h2 className="text-xl md:text-2xl font-bold font-heading uppercase text-white">
            REQUEST ACCOMPANYING HSE ACCREDITATION FILES
          </h2>
          <p className="text-slate-300 text-xs max-w-xl mx-auto leading-relaxed font-light">
            We provide prospective commercial clients, municipality evaluators, and corporate developers our detailed safety manual and history documents.
          </p>
          <div className="pt-2">
            <button
              onClick={() => alert("Corporate HSE Booklet request submitted! Our safety director will process your request shortly.")}
              className="inline-flex items-center gap-2 bg-[#C5A059] hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold text-xs uppercase px-6 py-3 rounded transition-all font-heading cursor-pointer shadow-lg"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>Get Safety Booklet</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
