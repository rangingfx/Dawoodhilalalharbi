/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { COMPANY_PROFILE } from '../data';
import Breadcrumbs from '../components/Breadcrumbs';
import { Award, Target, Eye, Shield, CheckCircle, ArrowRight } from 'lucide-react';

interface AboutViewProps {
  onNavigate: (hash: string) => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  const coreValues = [
    {
      title: "Absolute Safety Commitment (HSE)",
      desc: "Zero-compromise on occupational health. We train our workers to operate under high global safety standards, maintaining an active ISO 45001 rating.",
      icon: Shield
    },
    {
      title: "Compaction and Pouring Quality (QA/QC)",
      desc: "Our independent on-site laboratories test concrete compressive strength and earthwork compaction values daily to meet municipal regulations.",
      icon: Award
    },
    {
      title: "Vision 2030 Strategic Alignment",
      desc: "We actively invest in national localization goals and local content, and offer clear carrier paths for local Saudi national professionals.",
      icon: Target
    }
  ];

  const milestones = [
    { year: "2011", title: "Corporate Mobilization", desc: "First established in Riyadh as a local general utility contracting office, mobilizing 3 basic civil excavating crews." },
    { year: "2015", title: "MOMRA First Grade Accreditation", desc: "Expanded our operational capital to bid on municipal earthworks, civil utility lines, and heavy highway widening projects." },
    { year: "2019", title: "Western Province Mobilization", desc: "Opened our fully operational office in Jeddah and doubled our transport fleet size to address growing hospitality construction requirements." },
    { year: "2022", title: "Giga-Project Integrator Status", desc: "Successfully deployed over 80 heavy machinery units to support major vertical foundation excavations within the NEOM sector." },
    { year: "2025", title: "ISO Multi-Certification Upgrade", desc: "Successfully achieved audited certifications for ISO 9001:2015, ISO 45001:2018, and ISO 14001:2015." }
  ];

  return (
    <div className="bg-transparent min-h-screen text-slate-200">
      
      {/* Visual Header Banner for About Subpage */}
      <div className="bg-[#050B16]/60 pt-16 pb-12 relative overflow-hidden text-center text-white border-b border-white/5 backdrop-blur-md">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=1200&auto=format&fit=crop"
            alt="Saudi civil construction frame"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#050B16]/80"></div>
        </div>
        <div className="relative z-10 space-y-3">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
            The Dawood Hilal Heritage
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            ABOUT OUR CONTRACTING ESTABLISHMENT
          </h1>
          <p className="text-xs text-slate-300 max-w-xl mx-auto uppercase tracking-wide">
            Partner to KSA's Civil & Infrastructure Expansion
          </p>
        </div>
      </div>

      <Breadcrumbs paths={[{ label: "About Us Details" }]} />

      {/* 1. General Manager's Statement + Vision & Mission Split */}
      <section className="py-16 bg-transparent border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Management Profile and Address */}
            <div className="lg:col-span-5 glass-panel text-white rounded-2xl overflow-hidden shadow-2xl relative border border-white/10 bg-white/5 backdrop-blur-xl">
              <div className="absolute inset-0 bg-[#050B16]/65 pointer-events-none"></div>
              
              <div className="relative z-10 p-8 space-y-6">
                <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase block font-heading">
                  Leadership Address
                </span>
                
                <h3 className="text-xl font-bold font-heading uppercase leading-snug text-white">
                  "WE ARE PROUDLY CASTING THE SOLID FOUNDATION OF SAUDI'S BRIGHT FUTURE"
                </h3>
                
                <div className="h-0.5 bg-brand-gold/40 w-12 rounded"></div>

                <div className="text-xs text-slate-300 leading-relaxed space-y-4 italic font-light">
                  <p>
                    "For nearly 15 years, our general contracting division has been dedicated to delivering high quality construction services across Saudi Arabia. Building structures in Saudi's diverse climates requires absolute precision, professional engineering coordination, and high respect for national safety rules."
                  </p>
                  <p>
                    "As we support the Kingdom's Vision 2030, we continue to modernize our mechanical fleet, build local engineering skills, and invest. Our Grade 1 classification is more than just a certificate; it represents our commitment to absolute project quality."
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex justify-between items-center text-xs">
                  <div>
                    <div className="font-bold text-white font-heading">Eng. Dawood Hilal Al-Harbi</div>
                    <div className="text-brand-gold text-[10px] uppercase font-medium">Founder & General Manager</div>
                  </div>
                  <div className="border border-brand-gold/30 text-brand-gold px-2 py-1 text-[9px] uppercase font-mono rounded bg-white/5">
                    KSA Reg: 21303
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Corporate Vision & Mission Statement Panels */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <h2 className="text-xs text-brand-gold font-bold uppercase tracking-widest font-heading">
                  Our Purpose
                </h2>
                <h3 className="text-2xl font-bold text-white font-heading uppercase">
                  DELIVERING PRECISION FROM THE GROUND UP
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  To serve the growing commercial and infrastructure demands of Saudi Arabia by providing stable contracting operations, high technical capabilities, and an accident-free work culture.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                
                <div className="p-5 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm relative group hover:border-brand-gold/30 transition">
                  <div className="w-10 h-10 bg-[#050B16] border border-white/10 rounded flex items-center justify-center text-brand-gold mb-4 shadow">
                    <Target className="w-5 h-5" />
                  </div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-wide">
                    Our Corporate Mission
                  </h4>
                  <p className="text-xs text-slate-350 mt-2 leading-relaxed">
                    Execute complicated infrastructure projects safely, keeping timelines exact and helping client networks expand smoothly.
                  </p>
                </div>

                <div className="p-5 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm relative group hover:border-brand-gold/30 transition">
                  <div className="w-10 h-10 bg-[#050B16] border border-white/10 rounded flex items-center justify-center text-brand-gold mb-4 shadow">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-wide">
                    Our Long-Term Vision
                  </h4>
                  <p className="text-xs text-slate-355 mt-2 leading-relaxed">
                    To be the top-ranked civil partner in construction, recognized for our support of localized engineering development.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Core Operational Pillars Boxed Grid */}
      <section className="py-16 bg-transparent border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading mb-1 block">
              Ethical Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading uppercase">
              OUR CORE CORPORATE VALUES
            </h2>
            <div className="h-1 w-12 bg-brand-gold mx-auto mt-3 rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, idx) => {
              const ValueIcon = value.icon;
              return (
                <div
                  key={idx}
                  className="glass-panel rounded-xl p-6 hover:shadow-lg hover:border-brand-gold/30 transition-all duration-300 bg-white/5 backdrop-blur-md"
                >
                  <div className="p-3 bg-[#050B16] text-brand-gold rounded border border-white/10 self-start shrink-0 inline-block mb-4 shadow">
                    <ValueIcon className="w-5 h-5" />
                  </div>
                  <h4 className="text-white text-base font-bold uppercase tracking-wide mb-2 font-heading">
                    {value.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    {value.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. Group History Timeline Panel */}
      <section className="py-20 bg-transparent border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading mb-1 block">
              15-Year Journey
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading uppercase">
              OUR KEY GROWTH MILESTONES
            </h2>
            <div className="h-1 w-12 bg-brand-gold mx-auto mt-3 rounded"></div>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Consistently expanding our capabilities to support Saudi Arabia's modern development goals.
            </p>
          </div>

          {/* Vertical Stepper Timeline Web layout */}
          <div className="max-w-4xl mx-auto relative border-l-2 border-white/10 pl-6 md:pl-12 space-y-12">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative group">
                
                {/* Year Badge Node */}
                <div className="absolute -left-12 md:-left-18 top-0 w-8 md:w-11 h-8 md:h-11 bg-[#050B16] border-2 border-[#C5A059] rounded-full flex items-center justify-center text-[#C5A059] text-xs font-black font-heading shadow-md group-hover:scale-110 transition-transform">
                  {milestone.year}
                </div>

                <div className="glass-panel rounded-xl p-5 md:p-6 shadow-sm hover:shadow group-hover:border-[#C5A059]/40 transition-all bg-white/5 backdrop-blur-md">
                  <h4 className="text-white text-md font-bold uppercase tracking-wide font-heading">
                    {milestone.title}
                  </h4>
                  <p className="subtitle text-[10px] text-brand-gold font-semibold uppercase tracking-widest mt-0.5">
                    Official Milestone Achieved
                  </p>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                    {milestone.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Quality Standard Certifications Grid */}
      <section className="py-16 bg-transparent border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-xs text-brand-gold font-bold uppercase tracking-widest font-heading block mb-1">
              Safety & Regulatory
            </h3>
            <h2 className="text-2xl font-bold text-white font-heading uppercase">
              APPROVED ACCREDITATIONS
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {COMPANY_PROFILE.certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-xl p-5 shadow-sm hover:border-brand-gold/30 transition-all duration-300 backdrop-blur-sm"
              >
                <div className="w-12 h-12 bg-[#050B16] text-[#C5A059] rounded-full flex items-center justify-center mx-auto mb-3 border border-white/10 shadow-inner">
                  <CheckCircle className="w-5 h-5 shrink-0" />
                </div>
                <div className="text-white text-sm font-bold font-heading uppercase leading-none">{cert.title}</div>
                <div className="text-[10px] text-slate-400 mt-1 uppercase tracking-wide leading-tight">{cert.subtitle}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Team Dynamic CTA Banner */}
      <section className="bg-transparent py-16 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#050B16] via-[#050B16]/95 to-[#0d172a] opacity-80 pointer-events-none"></div>
        <div className="relative z-10 space-y-4 max-w-3xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold font-heading uppercase">
            COORDINATE WITH OUR TECHNICAL GROUP ON YOUR ESTIMATIONS
          </h2>
          <p className="text-slate-350 text-xs max-w-xl mx-auto leading-relaxed">
            Our estimation engineers provide structured value assessments to help you optimize construction pricing while meeting KSA building standards.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('#/contact')}
              className="bg-brand-gold hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold text-xs uppercase px-7 py-3 rounded transition-all shadow font-heading cursor-pointer"
            >
              Get in Touch Today
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
