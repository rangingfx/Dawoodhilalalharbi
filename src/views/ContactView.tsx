/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { COMPANY_PROFILE } from '../data';
import Breadcrumbs from '../components/Breadcrumbs';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle, ShieldCheck } from 'lucide-react';

export default function ContactView() {
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    category: 'General Contracting',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFieldChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    }
    if (!formData.company.trim()) {
      newErrors.company = 'Company/Entity name is required.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address format.';
      }
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Active phone or mobile is required.';
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Blueprint summary & specifications are required.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      // Scroll to form on validation error
      document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setInquirySubmitted(true);
    // Reset values
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      category: 'General Contracting',
      message: ''
    });
    setErrors({});
  };

  const categories = [
    { value: 'General Contracting', label: 'General Contracting / Turnkey Building' },
    { value: 'Civil Construction', label: 'Civil Structures & Concrete Rafts' },
    { value: 'Infrastructure', label: 'Wet/Dry Infrastructure Systems' },
    { value: 'Industrial Projects', label: 'Industrial Logistics & Slabs' },
    { value: 'MEP Services', label: 'Central MEP, HVAC & Civil Defense' },
    { value: 'Heavy Equipment Lease', label: 'Heavy Equipment Fleet Rental' },
    { value: 'Value Engineering', label: 'Support Design / Value Estimations' },
    { value: 'Careers', label: 'Employment Recruitment Applications' }
  ];

  return (
    <div className="bg-transparent min-h-screen text-slate-200 font-sans">
      
      {/* Visual Subpage Banner */}
      <div className="bg-[#050B16]/60 pt-16 pb-12 relative overflow-hidden text-center text-white border-b border-white/5 backdrop-blur-md">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop"
            alt="Riyadh skyline highway development construction focus"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#050B16]/80"></div>
        </div>
        <div className="relative z-10 space-y-3">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
            Partner Procurement
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            CONTACT OUR KSA OFFICES
          </h1>
          <p className="text-xs text-slate-300 max-w-xl mx-auto uppercase tracking-wide">
            Request price lists, tender estimations, or physical machinery audits
          </p>
        </div>
      </div>

      <Breadcrumbs paths={[{ label: "Contact Offices & Map" }]} />

      <section className="py-16 bg-transparent border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Office details, direct dialers, and mapping iframe */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="space-y-4">
                <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
                  Office Registry
                </span>
                <h3 className="text-2xl font-bold text-white font-heading uppercase leading-none">
                  DAWOOD HILAL CONTRACTING OFFICES
                </h3>
                <div className="h-0.5 bg-brand-gold w-12 rounded"></div>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Our team coordinates contracts and logistics from our main headquarters in Riyadh, with regional operations based in our Jeddah office.
                </p>
              </div>

              {/* Physical Addresses Cards */}
              <div className="space-y-4 text-xs font-light">
                
                {/* HQ Card */}
                <div className="p-5 border border-white/10 bg-white/5 rounded-xl space-y-3 backdrop-blur-md glass-panel">
                  <span className="text-[10px] text-brand-gold font-bold uppercase tracking-widest block font-heading">Riyadh Headquarters (HQ)</span>
                  <div className="flex items-start gap-2.5 text-slate-200">
                    <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                    <span>{COMPANY_PROFILE.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-200">
                    <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                    <span>{COMPANY_PROFILE.phone} (Main Line)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-200">
                    <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                    <span>{COMPANY_PROFILE.email}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-slate-200">
                    <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                    <span>{COMPANY_PROFILE.hours}</span>
                  </div>
                </div>

                {/* Jeddah Branch Card */}
                <div className="p-5 border border-white/10 bg-white/5 rounded-xl space-y-3 backdrop-blur-md glass-panel">
                  <span className="text-[10px] text-brand-gold font-bold uppercase tracking-widest block font-heading">Western Province Branch (Jeddah)</span>
                  <div className="flex items-start gap-2.5 text-slate-200">
                    <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                    <span>{COMPANY_PROFILE.branchAddress}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-200">
                    <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                    <span>{COMPANY_PROFILE.alternatePhone}</span>
                  </div>
                </div>

              </div>

              {/* Real Physical Google Map Iframe Embed */}
              <div className="rounded-xl overflow-hidden shadow-lg border-2 border-white/10 h-64 relative bg-[#050B16]">
                <iframe
                  title="Dawood Hilal Contracting Riyadh HQ Map Location"
                  src={COMPANY_PROFILE.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

            </div>

            {/* Right Column: Interactive Bidding / Contact Form Panel */}
            <div className="lg:col-span-7 glass-panel bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-brand-gold"></div>
              
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-5 h-5 text-brand-gold" />
                <h4 className="text-white font-bold text-sm uppercase tracking-wide font-heading">
                  TENDER PROCUREMENT SUBMITTER
                </h4>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-light mb-6">
                Fill out the required information below to submit a project inquiry. Our estimation engineers will review your files and contact you shortly.
              </p>

              {inquirySubmitted ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs p-6 rounded-lg text-center space-y-3 animate-in fade-in duration-300">
                  <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h5 className="font-bold uppercase tracking-wide text-sm font-heading text-emerald-400">Tender Inquiry Submitted!</h5>
                  <p className="text-[11px] leading-relaxed text-slate-300">
                    Thank you for your inquiry. Your procurement request has been cataloged under code <strong>DHC-{Math.floor(Math.random() * 90000) + 10000}</strong>. Our estimating office will contact you shortly.
                  </p>
                </div>
              ) : (
                <form id="contact-form" onSubmit={handleInquirySubmit} noValidate className="space-y-4 text-xs font-light">
                  
                  {Object.keys(errors).length > 0 && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-200 text-xs p-4 rounded-lg space-y-1 animate-in fade-in duration-300">
                      <p className="font-bold uppercase tracking-wider text-[11px] text-red-400">Submission Blocked — Please satisfy the following criteria:</p>
                      <ul className="list-disc pl-4 text-[10px] space-y-0.5 font-sans">
                        {Object.values(errors).map((err, i) => (
                          <li key={i}>{err}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] text-slate-450 uppercase font-semibold block mb-1">Your Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={e => handleFieldChange('name', e.target.value)}
                        placeholder="e.g. Eng. Khalid Al-Otaibi"
                        className={`w-full bg-[#050B16]/50 border rounded p-3 outline-none text-xs text-white transition-all ${
                          errors.name ? 'border-red-500/50 focus:border-red-500 bg-red-500/5' : 'border-white/10 focus:border-brand-gold'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[10px] text-red-400 mt-1 font-sans font-medium">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-450 uppercase font-semibold block mb-1">Company / Entity Name *</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={e => handleFieldChange('company', e.target.value)}
                        placeholder="e.g. Saudi Real Estate Partners"
                        className={`w-full bg-[#050B16]/50 border rounded p-3 outline-none text-xs text-white transition-all ${
                          errors.company ? 'border-red-500/50 focus:border-red-500 bg-red-500/5' : 'border-white/10 focus:border-brand-gold'
                        }`}
                      />
                      {errors.company && (
                        <p className="text-[10px] text-red-400 mt-1 font-sans font-medium">{errors.company}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] text-slate-450 uppercase font-semibold block mb-1">Email Address *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => handleFieldChange('email', e.target.value)}
                        placeholder="khalid@realestate.com"
                        className={`w-full bg-[#050B16]/50 border rounded p-3 outline-none text-xs text-white transition-all ${
                          errors.email ? 'border-red-500/50 focus:border-red-500 bg-red-500/5' : 'border-white/10 focus:border-brand-gold'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[10px] text-red-400 mt-1 font-sans font-medium">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-450 uppercase font-semibold block mb-1">Active Phone / Mobile *</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={e => handleFieldChange('phone', e.target.value)}
                        placeholder="+966 5X XXX XXXX"
                        className={`w-full bg-[#050B16]/50 border rounded p-3 outline-none text-xs text-white transition-all ${
                          errors.phone ? 'border-red-500/50 focus:border-red-500 bg-red-500/5' : 'border-white/10 focus:border-brand-gold'
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-[10px] text-red-400 mt-1 font-sans font-medium">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-450 uppercase font-semibold block mb-1">Inquiry category *</label>
                    <select
                      value={formData.category}
                      onChange={e => handleFieldChange('category', e.target.value)}
                      className="w-full bg-[#050B16] border border-white/10 rounded p-3 outline-none focus:border-brand-gold text-xs text-white"
                    >
                      {categories.map(cat => (
                        <option key={cat.value} value={cat.value} className="bg-[#050B16] text-white">
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-[#C5A059] uppercase font-semibold block mb-1">Blueprints Summary & Procurement Specifications *</label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={e => handleFieldChange('message', e.target.value)}
                      placeholder="Please outline site specifications: aggregate dimensions, concrete depth requirements, equipment needs, or bidding timelines..."
                      className={`w-full bg-[#050B16]/50 border rounded p-3 outline-none text-xs text-white resize-none font-light placeholder-slate-500 transition-all ${
                        errors.message ? 'border-red-500/50 focus:border-red-500 bg-red-500/5' : 'border-white/10 focus:border-brand-gold'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[10px] text-red-400 mt-1 font-sans font-medium">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#C5A059] hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold py-4 rounded text-[11px] uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Bidding Documents</span>
                  </button>

                </form>
              )}

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
