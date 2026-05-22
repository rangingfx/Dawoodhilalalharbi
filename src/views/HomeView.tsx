/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { COMPANY_PROFILE, SERVICES_DATA, PROJECTS_DATA } from '../data';
import IconResolver from '../components/IconResolver';
import { ArrowRight, CheckCircle, Shield, Award, MapPin, ExternalLink, Download, Phone } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (hash: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  // Select top 3 featured projects for Home Page showcase
  const featuredProjects = PROJECTS_DATA.slice(0, 3);
  // Select 3 specialized services for rapid preview
  const previewServices = SERVICES_DATA.slice(0, 3);

  const handleDownloadProfile = () => {
    alert(
      "Downloading Dawood Hilal General Contracting Corporate Profile (PDF)!\nIn actual deployment, this downloads our high-resolution Arabic-English corporate catalog."
    );
  };

  return (
    <div className="bg-transparent min-h-screen text-slate-100 font-sans">
      
      {/* 1. Cinematic Hero Block with Gradient-Overlays */}
      <section className="relative bg-transparent min-h-[90vh] flex items-center justify-center pt-20 pb-16 overflow-hidden">
        
        {/* Background photo block simulating cinematic construction visual */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop"
            alt="Saudi Arabia major infrastructure construction"
            className="w-full h-full object-cover opacity-25 object-center"
            referrerPolicy="no-referrer"
          />
          {/* Subtle slow dark to navy transition */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/60 via-brand-navy/90 to-brand-navy"></div>
          {/* Gold glowing geometric grid representation */}
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 bg-white/5 border border-brand-gold/30 text-brand-gold text-xs font-semibold px-3 py-1.5 rounded-full tracking-wider uppercase font-heading backdrop-blur-sm">
                <Shield className="w-3.5 h-3.5 shrink-0" />
                <span>MOMRA FIRST GRADE CONTRACTOR</span>
              </span>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading tracking-tight leading-tight uppercase">
                BUILDING THE HEROIC <span className="gold-gradient-text">INFRASTRUCTURE</span> OF SAUDI ARABIA
              </h1>
              
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-light">
                {COMPANY_PROFILE.tagline}. Partner with a premium Saudi general contracting provider with over {COMPANY_PROFILE.stats.yearsOfExperience} years of proven civil engineering excellence.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-2">
                <button
                  onClick={() => onNavigate('#/contact')}
                  className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold text-sm uppercase px-8 py-4 rounded shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Inquire Tender / RFP</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                
                <button
                  onClick={handleDownloadProfile}
                  className="w-full sm:w-auto border border-white/20 hover:border-brand-gold/60 text-white hover:text-brand-gold font-bold text-sm uppercase px-8 py-4 rounded transition-all duration-350 flex items-center justify-center gap-2 cursor-pointer bg-white/5"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Download Profile</span>
                </button>
              </div>

              {/* Quick mini trust logos */}
              <div className="pt-6 border-t border-white/5 flex flex-wrap items-center gap-6 justify-center lg:justify-start text-xs text-slate-500 font-heading">
                <span className="uppercase text-[10px] tracking-wider text-slate-400">Classified & Fully Certified:</span>
                <span>ISO 9001:2015</span>
                <span>•</span>
                <span>ISO 45001:2018</span>
                <span>•</span>
                <span>ISO 14001:2015</span>
              </div>
            </div>

            {/* Quick action card listing animated statistics */}
            <div className="lg:col-span-5 w-full max-w-sm mx-auto bg-brand-navy-light/40 border border-brand-gold/20 p-6 rounded-2xl glass-panel relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/10 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="text-center pb-4 border-b border-white/15">
                <h3 className="text-white text-md font-bold uppercase tracking-wide">
                  Corporate Statistics
                </h3>
                <p className="text-xs text-brand-gold uppercase tracking-widest font-heading">
                  Operational Pedigree
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 text-center">
                <div className="p-3 bg-[#050B16]/60 rounded border border-white/5">
                  <div className="text-white text-2xl font-black font-heading text-brand-gold">
                    {COMPANY_PROFILE.stats.yearsOfExperience}+
                  </div>
                  <div className="text-[10px] text-slate-400 uppercase font-medium">Years in KSA</div>
                </div>
                <div className="p-3 bg-[#050B16]/60 rounded border border-white/5">
                  <div className="text-white text-2xl font-black font-heading text-brand-gold">
                    {COMPANY_PROFILE.stats.completedProjects}+
                  </div>
                  <div className="text-[10px] text-slate-400 uppercase font-medium">Major Sites Done</div>
                </div>
                <div className="p-3 bg-[#050B16]/60 rounded border border-white/5">
                  <div className="text-white text-2xl font-black font-heading text-brand-gold">
                    {COMPANY_PROFILE.stats.heavyEquipmentFleet}+
                  </div>
                  <div className="text-[10px] text-slate-400 uppercase font-medium">Machinery fleet</div>
                </div>
                <div className="p-3 bg-[#050B16]/60 rounded border border-white/5">
                  <div className="text-white text-2xl font-black font-heading text-brand-gold">
                    {COMPANY_PROFILE.stats.safeManHours}
                  </div>
                  <div className="text-[10px] text-slate-400 uppercase font-medium">Safe Man Hours</div>
                </div>
              </div>

              <div className="mt-6 p-3 bg-brand-gold/5 border border-brand-gold/15 rounded text-xs text-slate-300">
                <div className="font-semibold text-brand-gold uppercase tracking-wider text-center text-[10px] mb-1">
                  Saudi National Compliance
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span>Local Content Rate:</span>
                  <span className="font-mono text-brand-gold font-bold">{COMPANY_PROFILE.stats.localContentRate}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Saudi Vision 2030 Alignment Panel */}
      <section className="bg-transparent py-16 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel text-white rounded-2xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
            
            <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4">
                <div className="text-brand-gold text-xs font-bold uppercase tracking-wide font-heading">
                  National Strategic Alignment
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading uppercase">
                  PARTNERING WITH THE KINGDOM'S VISION 2030 SUCCESS
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed font-light">
                  {COMPANY_PROFILE.vision2030Alignment}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                  <div className="flex items-center gap-2.5 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Active supplier for mega gigaproject foundations</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Highly dedicated to Saudi engineering talent</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Utilizes local supply routes for structural elements</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Grade 1 certified general construction processes</span>
                  </div>
                </div>
              </div>

              {/* Custom interactive badge and display banner */}
              <div className="lg:col-span-4 border border-white/10 p-6 rounded-xl bg-white/5 backdrop-blur-md text-center space-y-4 shadow-inner">
                <div className="text-xs text-slate-400 uppercase tracking-widest font-heading">Localization Rate</div>
                <div className="text-4xl font-extrabold text-brand-gold leading-none font-heading tracking-tight">62%</div>
                <p className="text-[11px] text-slate-300">
                  Reflecting our high operational investment back into local Saudi resources, materials, and machinery networks.
                </p>
                <button
                  onClick={() => onNavigate('#/about')}
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-gold hover:text-white uppercase transition-colors"
                >
                  <span>Explore Heritage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Core Contracting Services Preview */}
      <section className="py-20 bg-transparent border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs text-brand-gold font-bold uppercase tracking-widest font-heading mb-2">
              Corporate Capabilities
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white font-heading uppercase">
              PREMIUM CONTRACTING SERVICES
            </p>
            <div className="h-1 w-16 bg-brand-gold mx-auto mt-4 rounded"></div>
            <p className="text-sm text-slate-300 mt-4 leading-relaxed">
              We own and operate an advanced mechanical inventory, enabling us to deliver turnkey solutions from preliminary earthworks to complicated building handovers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {previewServices.map((service, idx) => (
              <div
                key={service.id}
                className="glass-panel rounded-xl overflow-hidden hover:shadow-2xl hover:border-brand-gold/30 transition-all duration-300 flex flex-col group"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <span className="absolute bottom-4 left-4 bg-brand-navy text-brand-gold text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded">
                    {service.category}
                  </span>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5 text-brand-gold mb-1">
                      <div className="p-2 bg-brand-navy text-brand-gold border border-white/5 rounded">
                        <IconResolver name={service.iconName} className="w-5 h-5 shrink-0" />
                      </div>
                      <h3 className="text-white text-lg font-bold font-heading uppercase group-hover:text-brand-gold transition-colors duration-200">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                      {service.shortDesc}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => onNavigate(`#/services?id=${service.id}`)}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-brand-gold hover:text-white uppercase tracking-wide self-start transition-colors duration-200 pt-2 cursor-pointer"
                  >
                    <span>Full Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('#/services')}
              className="inline-flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white hover:text-brand-gold font-bold text-xs uppercase px-7 py-3.5 rounded transition-all shadow cursor-pointer font-heading backdrop-blur-sm"
            >
              <span>View All 10 Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. Highlighted Saudi Projects Showcase */}
      <section className="py-20 bg-transparent text-white relative border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#050B16]/90 via-[#050B16]/95 to-[#0c1424]/90 opacity-95"></div>
          {/* Subtle neon glowing light effect for luxury tone */}
          <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block mb-2">
                Operational Highlights
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading uppercase">
                FEATURED INFRASTRUCTURE SHOWCASE
              </h2>
              <div className="h-1 w-20 bg-brand-gold mt-4 rounded"></div>
              <p className="text-xs text-slate-350 mt-4 leading-relaxed">
                Explore our successful civil handovers across Riyadh, Jubilee, Eastern Province, and complex remote desert sectors in NEOM.
              </p>
            </div>
            
            <button
              onClick={() => onNavigate('#/projects')}
              className="bg-brand-gold hover:bg-brand-gold-dark text-brand-navy font-bold text-xs uppercase px-6 py-3 rounded transition-all shrink-0 cursor-pointer font-heading shadow"
            >
              Browse All Projects
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="glass-panel rounded-xl overflow-hidden hover:border-brand-gold/45 transition-all duration-300 flex flex-col justify-between h-full group bg-white/5 backdrop-blur-md"
              >
                <div>
                  <div className="h-52 overflow-hidden relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <span className="absolute bottom-4 left-4 bg-brand-gold text-brand-navy text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded">
                      {project.status}
                    </span>
                    <span className="absolute bottom-4 right-4 text-xs text-slate-350 flex items-center gap-1 bg-black/40 px-2 py-0.5 rounded font-heading">
                      <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span>{project.location.split(',')[0]}</span>
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-white text-md font-bold uppercase font-heading group-hover:text-brand-gold transition-colors duration-200">
                      {project.title}
                    </h3>
                    
                    <div className="flex justify-between items-center text-xs text-slate-400 py-1 border-y border-white/5">
                      <span>Client: <strong className="text-slate-250 font-medium">{project.client}</strong></span>
                      <span>{project.year}</span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                      {project.scopeOfWork[0]}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => onNavigate(`#/projects?id=${project.id}`)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-brand-gold hover:text-white uppercase tracking-wide cursor-pointer"
                  >
                    <span>View Technical Scope</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Why Choose Us (Corporate Credentials) */}
      <section className="bg-transparent py-20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
                Corporate Credentials
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading uppercase leading-tight">
                WHY LEADING SAUDI ENTITIES CHOOSE DAWOOD HILAL
              </h2>
              <div className="h-1 w-16 bg-brand-gold rounded"></div>
              
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                Our reputation is built on high compliance, transparency, and a solid safety record. We treat every civil concrete pour or infrastructure trench as part of our commitment to KSA infrastructure success.
              </p>

              <div className="space-y-4 pt-2">
                
                <div className="flex gap-4 p-4 bg-white/5 border border-white/10 rounded-lg shadow-sm hover:border-brand-gold/30 transition-all duration-300 backdrop-blur-sm">
                  <div className="p-2.5 bg-[#050B16] text-brand-gold border border-white/5 rounded self-start shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm uppercase tracking-wide">MOMRA Grade 1 Contractor</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Officially classified by the Saudi Ministry of Municipal & Rural Affairs for executing large-scale structural development agreements.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-white/5 border border-white/10 rounded-lg shadow-sm hover:border-brand-gold/30 transition-all duration-300 backdrop-blur-sm">
                  <div className="p-2.5 bg-[#050B16] text-brand-gold border border-white/5 rounded self-start shrink-0">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm uppercase tracking-wide">Elite Safety System (ISO 45001)</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Maintaining an outstanding safety record across millions of active hours, conforming to strict global guidelines.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-white/5 border border-white/10 rounded-lg shadow-sm hover:border-brand-gold/30 transition-all duration-300 backdrop-blur-sm">
                  <div className="p-2.5 bg-[#050B16] text-brand-gold border border-white/5 rounded self-start shrink-0">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm uppercase tracking-wide">In-House Heavy Equipment Fleet</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Over 220 certified crawlers, graders, dumpers, and cranes, ensuring rapid deployment and zero equipment downtime.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Visual background simulation using composite grids */}
            <div className="lg:col-span-6 relative">
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-brand-gold to-[#050B16] rounded-2xl blur opacity-15"></div>
              
              <div className="glass-panel rounded-2xl p-6 md:p-8 relative z-10 space-y-6 shadow-xl bg-white/5 backdrop-blur-md">
                <div className="relative h-64 rounded-xl overflow-hidden shadow">
                  <img
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop"
                    alt="General contracting process inspection"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                    <span className="font-heading">Riyadh Heights Site Inspection</span>
                    <span className="text-brand-gold uppercase tracking-wider font-bold">100% Compliant</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-4 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm animate-in fade-in">
                    <div className="text-2xl font-bold font-heading text-white">100%</div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-wider">Saudi Council Reg</div>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm animate-in fade-in">
                    <div className="text-2xl font-bold font-heading text-white">Zero</div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-wider">LTI (Lost Time Injury)</div>
                  </div>
                </div>

                <p className="text-center text-xs text-slate-400 font-heading">
                  "Our engineering and field QA/QC teams follow strict structural guidelines."
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Professional Testimonials Slide Section */}
      <section className="py-20 bg-transparent border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block mb-2">
              Client Feedback
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading uppercase">
              WHAT OUR SAUDI PARTNERS SAY
            </h2>
            <div className="h-1 w-16 bg-brand-gold mx-auto mt-3 rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="glass-panel p-6 rounded-xl relative shadow-sm hover:border-brand-gold/30 transition-colors bg-white/5 backdrop-blur-md">
              <span className="text-4xl text-brand-gold/30 font-serif absolute top-4 left-4">“</span>
              <div className="pt-6 text-xs text-slate-300 leading-relaxed relative z-10 italic">
                "Dawood Hilal Contracting mobilized and completed our warehouse raft foundations ahead of schedule. Their attention to compaction density values exceeded our technical expectations."
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white uppercase font-heading">Eng. Saeed Al-Ghamdi</div>
                  <div className="text-[10px] text-slate-400 uppercase">Jubail Petrochemical Logistics</div>
                </div>
                <div className="text-brand-gold text-xs font-bold font-mono">★★★★★</div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-xl relative shadow-sm hover:border-brand-gold/30 transition-colors bg-white/5 backdrop-blur-md">
              <span className="text-4xl text-brand-gold/30 font-serif absolute top-4 left-4">“</span>
              <div className="pt-6 text-xs text-slate-300 leading-relaxed relative z-10 italic">
                "For high-volume concrete pouring during hot summer nights, their team applied thermal control systems flawlessly. We highly recommend them for major civil frame projects."
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white uppercase font-heading">QA/QC Auditor</div>
                  <div className="text-[10px] text-slate-400">Riyadh Heights Building Commission</div>
                </div>
                <div className="text-brand-gold text-xs font-bold font-mono">★★★★★</div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-xl relative shadow-sm hover:border-brand-gold/30 transition-colors bg-white/5 backdrop-blur-md">
              <span className="text-4xl text-brand-gold/30 font-serif absolute top-4 left-4">“</span>
              <div className="pt-6 text-xs text-slate-300 leading-relaxed relative z-10 italic">
                "Their on-site safety coordinators are thorough. Achieving 0 LTI on a complex urban utility project with Dawood Hilal in Al-Qassim is a major milestone for our team."
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white uppercase font-heading">Municipality Inspector</div>
                  <div className="text-[10px] text-slate-400">MOMRA Infrastructure Unit</div>
                </div>
                <div className="text-brand-gold text-xs font-bold font-mono">★★★★★</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Bottom Contact Call to Action Banner */}
      <section className="bg-transparent py-20 text-white relative overflow-hidden border-b border-white/5">
        {/* Luminous luxury styling background circle */}
        <div className="absolute left-1/2 top-1/2 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
            Saudi National Growth Partner
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading uppercase leading-tight text-white">
            READY TO MOBILIZE ON YOUR NEXT CONTRACTING TENDER?
          </h2>
          <p className="text-slate-300 text-sm max-w-2xl mx-auto leading-relaxed">
            Reach out to our engineering offices in Riyadh or Jeddah. Send us your project blueprints to receive a thorough material list and competitive timeline proposal.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onNavigate('#/contact')}
              className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold text-sm uppercase px-8 py-3.5 rounded transition shadow-lg cursor-pointer font-heading"
            >
              Contact our Engineering Office
            </button>
            
            <a
              href="tel:+966506488307"
              className="w-full sm:w-auto border border-brand-gold/40 hover:border-brand-gold text-brand-gold text-sm font-bold uppercase px-8 py-3.5 rounded transition flex items-center justify-center gap-2 bg-white/5 backdrop-blur-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call +966 50 648 8307</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
