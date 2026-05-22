/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { 
  ShieldAlert, 
  FileText, 
  CheckCircle, 
  Award, 
  ExternalLink, 
  Copy, 
  Check, 
  Building, 
  Landmark, 
  FileCheck2 
} from 'lucide-react';

interface LegalViewsProps {
  initialTab?: 'privacy' | 'terms' | 'certificates';
}

export default function LegalViews({ initialTab = 'privacy' }: LegalViewsProps) {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'certificates'>(initialTab);
  const [copied, setCopied] = useState(false);

  const copyIBAN = () => {
    navigator.clipboard.writeText("SA2010000001400033795406");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    // Parse route hash parameter to pick correct tab layout dynamically
    const hash = window.location.hash;
    if (hash === '#/terms') {
      setActiveTab('terms');
    } else if (hash === '#/certificates') {
      setActiveTab('certificates');
    } else {
      setActiveTab('privacy');
    }
  }, [window.location.hash]);

  return (
    <div className="bg-transparent min-h-screen text-slate-200 font-sans">
      
      {/* Visual Subpage Banner */}
      <div className="bg-[#050B16]/60 pt-16 pb-12 relative overflow-hidden text-center text-white border-b border-white/5 backdrop-blur-md">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop"
            alt="Corporate contract signing"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#050B16]/80"></div>
        </div>
        <div className="relative z-10 space-y-3">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
            Legal & Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {activeTab === 'privacy' 
              ? "PRIVACY POLICY" 
              : activeTab === 'terms' 
              ? "TERMS & CONDITIONS OF USE" 
              : "REGISTRY & CERTIFICATES"}
          </h1>
          <p className="text-xs text-slate-300 max-w-xl mx-auto uppercase tracking-wide">
            Conforming to National Data Governance standards of Saudi Arabia
          </p>
        </div>
      </div>

      <Breadcrumbs 
        paths={[{ 
          label: activeTab === 'privacy' 
            ? "Privacy Policy" 
            : activeTab === 'terms' 
            ? "Terms & Conditions" 
            : "Registry & Certificates" 
        }]} 
      />

      <section className="py-16 bg-transparent border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Direct Navigation Toggles */}
            <div className="lg:col-span-3 space-y-4">
              <button
                onClick={() => { setActiveTab('privacy'); window.location.hash = '#/privacy'; }}
                className={`w-full text-left font-heading text-xs uppercase p-4 rounded-lg border transition-all flex items-center justify-between font-bold cursor-pointer ${
                  activeTab === 'privacy'
                    ? 'bg-brand-gold text-brand-navy border-brand-gold shadow'
                    : 'bg-white/5 border-white/10 text-slate-350 hover:text-white hover:border-brand-gold backdrop-blur-sm'
                }`}
              >
                <span>Privacy & Data Protection</span>
                <CheckCircle className={`w-4 h-4 ${activeTab === 'privacy' ? 'text-brand-navy' : 'text-slate-500'}`} />
              </button>
              
              <button
                onClick={() => { setActiveTab('terms'); window.location.hash = '#/terms'; }}
                className={`w-full text-left font-heading text-xs uppercase p-4 rounded-lg border transition-all flex items-center justify-between font-bold cursor-pointer ${
                  activeTab === 'terms'
                    ? 'bg-brand-gold text-brand-navy border-brand-gold shadow'
                    : 'bg-white/5 border-white/10 text-slate-350 hover:text-white hover:border-brand-gold backdrop-blur-sm'
                }`}
              >
                <span>Terms of General Use</span>
                <CheckCircle className={`w-4 h-4 ${activeTab === 'terms' ? 'text-brand-navy' : 'text-slate-500'}`} />
              </button>

              <button
                onClick={() => { setActiveTab('certificates'); window.location.hash = '#/certificates'; }}
                className={`w-full text-left font-heading text-xs uppercase p-4 rounded-lg border transition-all flex items-center justify-between font-bold cursor-pointer ${
                  activeTab === 'certificates'
                    ? 'bg-brand-gold text-brand-navy border-brand-gold shadow'
                    : 'bg-white/5 border-white/10 text-slate-350 hover:text-white hover:border-brand-gold backdrop-blur-sm'
                }`}
              >
                <span>Registry & Certificates</span>
                <CheckCircle className={`w-4 h-4 ${activeTab === 'certificates' ? 'text-brand-navy' : 'text-slate-500'}`} />
              </button>
            </div>

            {/* Right Column: Complete Legal text displays dynamically */}
            <div className="lg:col-span-9 glass-panel bg-white/5 border border-white/10 p-6 md:p-10 rounded-2xl shadow-xl text-slate-300 space-y-6 text-xs font-light leading-relaxed backdrop-blur-xl">
              
              {activeTab === 'privacy' && (
                /* ----- PRIVACY POLICY SECTIONS ----- */
                <div className="space-y-6 animate-in fade-in duration-300">
                  
                  <div className="flex items-center gap-2 border-b border-white/5 pb-4">
                    <ShieldAlert className="w-5 h-5 text-brand-gold shrink-0" />
                    <h3 className="text-white text-base font-bold uppercase font-heading">
                      KSA National Data Protection Conformity
                    </h3>
                  </div>

                  <p className="font-medium text-white">
                    Last Updated: May 22, 2026. Approved by Dawood Hilal Compliance Division.
                  </p>

                  <div className="space-y-4">
                    <h4 className="font-bold text-white uppercase font-heading text-sm">1. Data Minimization & Collection</h4>
                    <p>
                      Dawood Hilal Contracting is dedicated to safeguarding private personal and entity data. We collect customer records (primarily through our Career Application form and Tenders Procurement submitter) for clear professional vetting, licensing validation, and estimation calculations.
                    </p>
                    <p>
                      The categories of data collected include: Full name, active corporate email coordinates, Saudi Council of Engineers (SCE) registry codes, and attached raw resume parameters.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-white uppercase font-heading text-sm">2. Use of Collected Material parameters</h4>
                    <p>
                      Collected records are processed exclusively for:
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>Mobilizing and drafting pricing layouts for requested RFPs.</li>
                      <li>Reviewing credentials of safety personnel and site supervisors.</li>
                      <li>Ensuring compliance with Saudi localization quotas (Saudization).</li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-white uppercase font-heading text-sm">3. Local Secure Records Storage</h4>
                    <p>
                      Your parameters are stored inside secure database architectures inside the Kingdom of Saudi Arabia, conforming to standard cloud protection parameters. We do not sell or lease corporate information to third-party brokers.
                    </p>
                  </div>

                </div>
              )}

              {activeTab === 'terms' && (
                /* ----- TERMS & CONDITIONS SECTIONS ----- */
                <div className="space-y-6 animate-in fade-in duration-300">
                  
                  <div className="flex items-center gap-2 border-b border-white/5 pb-4">
                    <FileText className="w-5 h-5 text-brand-gold shrink-0" />
                    <h3 className="text-white text-base font-bold uppercase font-heading">
                      Terms & Conditions of General Use
                    </h3>
                  </div>

                  <p className="font-medium text-white">
                    Last Updated: May 22, 2026. Approved by Legal Counsel.
                  </p>

                  <div className="space-y-4">
                    <h4 className="font-bold text-white uppercase font-heading text-sm">1. Intellectual Property & Domain limits</h4>
                    <p>
                      All materials listed on <strong className="text-white font-semibold">dawoodhilalalharbi.com</strong> (including graphics, logos, text scope of works copy, and layout configurations) are protected by intellectual property protocols under the laws of the Kingdom of Saudi Arabia. Unauthorized duplication or utilization of these materials is strictly forbidden.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-white uppercase font-heading text-sm">2. Bidding Estimates Disclaimer</h4>
                    <p>
                      Calculations, timeline estimations, and material scopes outputs provided by our digital search modals or RFP forms are preliminary guidelines for general planning. Final contracting pricing metrics require formal signed, stamped physical documents from our Riyadh estimation department.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-white uppercase font-heading text-sm">3. Regulatory Compliance & Jurisdiction</h4>
                    <p>
                      These Terms conform to the laws & requirements of Saudi Arabia. Any legal disputes arising from portal utilization will be settled under the jurisdiction of the competent courts in Riyadh.
                    </p>
                  </div>

                </div>
              )}

              {activeTab === 'certificates' && (
                /* ----- CERTIFICATES & CREDENTIALS SECTIONS ----- */
                <div className="space-y-6 animate-in fade-in duration-300">
                  
                  <div className="flex items-center gap-2 border-b border-white/5 pb-4">
                    <Award className="w-5 h-5 text-brand-gold shrink-0" />
                    <h3 className="text-white text-base font-bold uppercase font-heading">
                      Official Commercial Registry & Bank Credentials
                    </h3>
                  </div>

                  <p className="font-medium text-white">
                    Verified Regulatory and Banking Records. Last updated and audited: May 22, 2026.
                  </p>

                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    Under the regulations of the Ministry of Commerce and the Saudi Central Bank, Dawood Hilal Salem Alharbi For General Contracting is fully classified and compliant. Below are the official credentials authorized for procurement tenders, joint ventures, and municipal contracts.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* Commercial Registration Certificate Card */}
                    <div className="border border-white/10 bg-[#050B16]/50 p-6 rounded-xl space-y-4 relative overflow-hidden backdrop-blur-md flex flex-col justify-between">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-[#C5A059]/5 rounded-bl-full pointer-events-none"></div>
                      
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded bg-[#C5A059]/10 flex items-center justify-center text-[#C5A059] shrink-0">
                            <Building className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-[10px] text-[#C5A059] font-bold uppercase tracking-wider">Ministry of Commerce</div>
                            <h4 className="font-heading font-extrabold text-white text-xs uppercase text-left">Commercial Registration</h4>
                          </div>
                        </div>

                        <div className="h-px bg-white/5"></div>
                        
                        <div className="space-y-3 text-[11px] leading-relaxed">
                          <div>
                            <span className="text-slate-400 block text-[10px] uppercase tracking-wider text-left">Establishment Name</span>
                            <span className="text-white font-medium block text-left">Dawood Hilal Salem Alharbi For General Contracting Establishment</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase tracking-wider text-left">National ID / CR</span>
                              <span className="text-brand-gold font-mono font-bold text-xs select-all block text-left">7038243619</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase tracking-wider text-left">Release Date</span>
                              <span className="text-slate-200 font-mono block text-left">06/02/2024</span>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase tracking-wider text-left">Entity Type</span>
                              <span className="text-slate-200 block text-left font-light">Establishment</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase tracking-wider text-left">Status Code</span>
                              <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider mt-0.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                Active
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 mt-auto">
                        <div className="p-2.5 bg-[#050B16] rounded border border-white/5 text-[10px] text-slate-400 font-mono flex items-center gap-2">
                          <FileCheck2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                          <span>MOC Verified Certificate #7038243619</span>
                        </div>
                      </div>
                    </div>

                    {/* SNB IBAN Bank Account Letter Card */}
                    <div className="border border-white/10 bg-[#050B16]/50 p-6 rounded-xl space-y-4 relative overflow-hidden backdrop-blur-md flex flex-col justify-between">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full pointer-events-none"></div>
                      
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                            <Landmark className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider text-left">Saudi National Bank (SNB)</div>
                            <h4 className="font-heading font-extrabold text-white text-xs uppercase text-left">Official Bank Certificate</h4>
                          </div>
                        </div>

                        <div className="h-px bg-white/5"></div>
                        
                        <div className="space-y-3 text-[11px] leading-relaxed">
                          <div>
                            <span className="text-slate-400 block text-[10px] uppercase tracking-wider text-left">Account Title / Beneficiary</span>
                            <span className="text-white font-medium block text-left">Mr. Dawood Hilal Salem Alharbi For General Contracting ID</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase tracking-wider text-left">Account Number</span>
                              <span className="text-slate-200 font-mono select-all block text-left">01400033795406</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase tracking-wider text-left">SWIFT Code (BIC)</span>
                              <span className="text-slate-200 font-mono select-all block text-left">NCBKSAJE</span>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <span className="text-slate-400 block text-[10px] uppercase tracking-wider text-left">Verified IBAN Number</span>
                            <div className="flex items-center gap-1.5">
                              <span className="text-brand-gold bg-[#C5A059]/10 text-[11px] px-2 py-1.5 rounded font-mono font-bold flex-grow select-all break-all tracking-wide text-center uppercase border border-[#C5A059]/20">
                                SA20 1000 0001 4000 3379 5406
                              </span>
                              <button
                                onClick={copyIBAN}
                                type="button"
                                className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-slate-300 hover:text-white transition duration-200 shrink-0 cursor-pointer"
                                title="Copy IBAN Code to Clipboard"
                              >
                                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400 animate-bounce" /> : <Copy className="w-3.5 h-3.5" />}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 mt-auto flex flex-col gap-2">
                        <a
                          href="https://alah.li/3WKo0ZL"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full flex items-center justify-center gap-1.5 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 hover:border-emerald-500/30 text-emerald-400 text-[10px] font-bold py-2 rounded uppercase tracking-wider transition-colors duration-200 text-center"
                        >
                          <span>Verify Live on SNB Portal</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-2 mt-4">
                    <h5 className="font-heading font-extrabold text-[10px] uppercase tracking-wider text-brand-gold flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 text-brand-gold font-bold" />
                      Legal Audit & Corporate Validity Notice
                    </h5>
                    <p className="text-[10px] leading-relaxed font-light text-slate-400">
                      These parameters are verified and updated in accordance with Saudi Arabian commercial policies. Corporate partners or governmental procurement offices are licensed to store these indices exclusively for ongoing tender bids and active contracting works. No liability is assumed for unauthorized external duplication.
                    </p>
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
