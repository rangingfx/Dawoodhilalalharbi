/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { CAREERS_DATA } from '../data';
import Breadcrumbs from '../components/Breadcrumbs';
import { Briefcase, MapPin, Award, CheckCircle, Send, FileText, ChevronRight } from 'lucide-react';

export default function CareersView() {
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    sceNumber: '',
    experience: '3-5 Years',
    letter: '',
    resumeText: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleApply = (jobId: string) => {
    setSelectedJobId(jobId);
    setApplicationSubmitted(false);
    window.scrollTo({
      top: document.getElementById('application-form-block')?.offsetTop || 350,
      behavior: 'smooth'
    });
  };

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
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address format.';
      }
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile phone is required.';
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.resumeText.trim()) {
      newErrors.resumeText = 'Plain text resume (CV) details are required.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      document.getElementById('careers-form')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setApplicationSubmitted(true);
    // Reset fields
    setFormData({
      name: '',
      email: '',
      phone: '',
      sceNumber: '',
      experience: '3-5 Years',
      letter: '',
      resumeText: ''
    });
    setErrors({});
  };

  const activeJob = CAREERS_DATA.find(j => j.id === selectedJobId) || CAREERS_DATA[0];

  return (
    <div className="bg-transparent min-h-screen text-slate-200 font-sans">
      
      {/* Visual Subpage Banner */}
      <div className="bg-[#050B16]/60 pt-16 pb-12 relative overflow-hidden text-center text-white border-b border-white/5 backdrop-blur-md">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop"
            alt="Saudi engineers discussing site blueprint"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#050B16]/80"></div>
        </div>
        <div className="relative z-10 space-y-3">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
            Saudi National Growth
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            CAREER OPPORTUNITIES
          </h1>
          <p className="text-xs text-slate-300 max-w-xl mx-auto uppercase tracking-wide">
            Build KSA's Giga infrastructure with a Grade 1 Classified Firm
          </p>
        </div>
      </div>

      <Breadcrumbs paths={[{ label: "Careers & Recruitment" }]} />

      {/* 1. Introductory and Giga projects career overview */}
      <section className="py-16 bg-transparent border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
                saudization & technical Talent
              </span>
              <h2 className="text-3xl font-extrabold text-white font-heading uppercase leading-tight">
                LAUNCH YOUR CIVIL OR SURVEYING CAREER WITH US
              </h2>
              <div className="h-1 w-12 bg-brand-gold rounded"></div>
              
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                At Dawood Hilal, we value technical precision, field safety, and continuous professional growth. In alignment with Saudi Vision 2030, we actively recruit and support local Saudi national engineers, safety inspectors, and heavy-machinery managers.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
                <div className="flex items-start gap-2.5 text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Approved training for Saudi Council Engineers (SCE)</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Inclusion in NEOM and Giga-Project infrastructure teams</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Top safety and health training (NEBOSH & ISO)</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Competitive compensation packages and insurance</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 glass-panel bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-4 backdrop-blur-xl">
              <div className="w-12 h-12 bg-[#050B16] border border-white/10 text-brand-gold rounded-full flex items-center justify-center mx-auto shadow-inner">
                <Briefcase className="w-5 h-5" />
              </div>
              <h4 className="text-white font-bold text-sm uppercase font-heading">Spontaneous application</h4>
              <p className="text-xs text-slate-450 leading-relaxed font-light">
                Don't see a current listing matching your specialization? Send your information, Saudi Council Registry, and cover details directly to our HR database.
              </p>
              <button
                onClick={() => handleApply('spontaneous')}
                className="bg-[#C5A059] hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold text-xs uppercase px-5 py-2.5 rounded transition shadow-md cursor-pointer"
              >
                Send General Application
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Interactive Job Listings & Detailed Spec forms Column Grid */}
      <section className="py-16 bg-transparent border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Active Job Listings cards list */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-xs text-brand-gold font-bold uppercase tracking-widest font-heading mb-4">
                Active Listings ({CAREERS_DATA.length})
              </h3>

              <div className="space-y-4">
                {CAREERS_DATA.map(job => (
                  <div
                    key={job.id}
                    className={`glass-panel border rounded-xl p-5 hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer bg-white/5 backdrop-blur-md ${
                      selectedJobId === job.id ? 'border-brand-gold bg-white/10 shadow-md' : 'border-white/10 hover:border-white/20'
                    }`}
                    onClick={() => setSelectedJobId(job.id)}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] text-slate-450 font-semibold uppercase tracking-wider">
                        <span>{job.department}</span>
                        <span className="bg-brand-gold text-brand-navy px-2 py-0.5 rounded font-mono font-bold text-[9px] tracking-wide">{job.type}</span>
                      </div>
                      
                      <h4 className="text-white text-base font-bold uppercase font-heading">
                        {job.title}
                      </h4>

                      <div className="text-xs text-slate-350 flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                          <span>{job.location}</span>
                        </span>
                        <span>•</span>
                        <span>{job.experience}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-light">Click to view role requirements</span>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleApply(job.id); }}
                        className="text-brand-gold font-bold uppercase flex items-center gap-1 hover:text-white transition"
                      >
                        <span>Apply Now</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Selected Job Specifics Detail & Application Input Panel */}
            <div id="application-form-block" className="lg:col-span-6 space-y-6">
              
              <div className="glass-panel border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden bg-white/5 backdrop-blur-xl">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-brand-gold"></div>
                
                {/* Job Specs details header */}
                <div className="pb-4 border-b border-white/5">
                  <div className="text-[10px] text-brand-gold font-semibold uppercase tracking-widest">
                    Role details:
                  </div>
                  <h3 className="text-white text-lg font-bold uppercase font-heading mt-1">
                    {selectedJobId === 'spontaneous' ? 'Spontaneous General Application' : activeJob.title}
                  </h3>
                  <span className="text-[11px] text-slate-350 block mt-1">
                    {selectedJobId === 'spontaneous' ? 'HR Talent Pool Database' : activeJob.department} | {selectedJobId === 'spontaneous' ? 'Riyadh / Jeddah' : activeJob.location}
                  </span>
                </div>

                {selectedJobId !== 'spontaneous' && (
                  <div className="py-4 space-y-4">
                    {/* Brief description steps */}
                    <div className="space-y-2">
                      <span className="text-[10px] text-slate-400 font-semibold uppercase block">Core Responsibilities:</span>
                      <ul className="space-y-1.5 text-xs text-slate-300 font-light list-disc pl-4">
                        {activeJob.description.map((desc, idx) => (
                          <li key={idx}>{desc}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Requirements checklist */}
                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <span className="text-[10px] text-slate-450 font-semibold uppercase block text-brand-gold">Prerequisite Specifications:</span>
                      <ul className="space-y-1.5 text-xs text-slate-300 font-light list-disc pl-4">
                        {activeJob.requirements.map((req, idx) => (
                          <li key={idx} className="font-medium text-slate-200">{req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* The Interactive Application Form */}
                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="w-4 h-4 text-brand-gold" />
                    <h4 className="text-white font-bold text-xs uppercase tracking-wide font-heading">
                      Submit Employment Inquiry
                    </h4>
                  </div>

                  {applicationSubmitted ? (
                    <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs p-5 rounded-lg text-center space-y-2 animate-in fade-in duration-300">
                      <div className="w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow">
                        <CheckCircle className="w-5 h-5" />
                      </div>
                      <h5 className="font-bold uppercase tracking-wide">Submission Success!</h5>
                      <p className="text-[11px] leading-relaxed text-slate-300">
                        Thank you for applying. Your layout profile has been recorded inside our recruitment database. Our HR coordinators will contact you should your qualifications match project needs.
                      </p>
                    </div>
                  ) : (
                    <form id="careers-form" onSubmit={handleFormSubmit} noValidate className="space-y-4 text-xs font-light">
                      
                      {Object.keys(errors).length > 0 && (
                        <div className="bg-red-500/10 border border-red-500/30 text-red-200 text-xs p-4 rounded-lg space-y-1 animate-in fade-in duration-300">
                          <p className="font-bold uppercase tracking-wider text-[11px] text-red-400">Application Blocked — Please satisfy the following criteria:</p>
                          <ul className="list-disc pl-4 text-[10px] space-y-0.5 font-sans">
                            {Object.values(errors).map((err, i) => (
                              <li key={i}>{err}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] text-slate-450 uppercase font-semibold block mb-1">Full Name *</label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => handleFieldChange('name', e.target.value)}
                            placeholder="e.g. Eng. Khalid Mansour"
                            className={`w-full bg-[#050B16]/50 border rounded p-2.5 outline-none text-white text-xs transition-all ${
                              errors.name ? 'border-red-500/50 focus:border-red-500 bg-red-500/5' : 'border-white/10 focus:border-brand-gold'
                            }`}
                          />
                          {errors.name && (
                            <p className="text-[10px] text-red-400 mt-1 font-sans font-medium">{errors.name}</p>
                          )}
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-450 uppercase font-semibold block mb-1">Email Address *</label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleFieldChange('email', e.target.value)}
                            placeholder="khalid@example.com"
                            className={`w-full bg-[#050B16]/50 border rounded p-2.5 outline-none text-white text-xs transition-all ${
                              errors.email ? 'border-red-500/50 focus:border-red-500 bg-red-500/5' : 'border-white/10 focus:border-brand-gold'
                            }`}
                          />
                          {errors.email && (
                            <p className="text-[10px] text-red-400 mt-1 font-sans font-medium">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] text-slate-450 uppercase font-semibold block mb-1">Mobile Phone *</label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleFieldChange('phone', e.target.value)}
                            placeholder="+966 5X XXX XXXX"
                            className={`w-full bg-[#050B16]/50 border rounded p-2.5 outline-none text-white text-xs transition-all ${
                              errors.phone ? 'border-red-500/50 focus:border-red-500 bg-red-500/5' : 'border-white/10 focus:border-brand-gold'
                            }`}
                          />
                          {errors.phone && (
                            <p className="text-[10px] text-red-400 mt-1 font-sans font-medium">{errors.phone}</p>
                          )}
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-450 uppercase font-semibold block mb-1">Saudi Council of Engineers ID (SCE)</label>
                          <input
                            type="text"
                            value={formData.sceNumber}
                            onChange={(e) => handleFieldChange('sceNumber', e.target.value)}
                            placeholder="e.g. Reg-104859"
                            className="w-full bg-[#050B16]/50 border border-white/10 rounded p-2.5 outline-none focus:border-brand-gold text-white text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] text-slate-450 uppercase font-semibold block mb-1">Years of active KSA Site Experience *</label>
                        <select
                          value={formData.experience}
                          onChange={(e) => handleFieldChange('experience', e.target.value)}
                          className="w-full bg-[#050B16] border border-white/10 rounded p-2.5 outline-none focus:border-brand-gold text-white text-xs"
                        >
                          <option className="bg-[#050B16] text-white">Below 3 Years</option>
                          <option className="bg-[#050B16] text-white">3-5 Years</option>
                          <option className="bg-[#050B16] text-white">5-10 Years</option>
                          <option className="bg-[#050B16] text-white">Above 10 Years</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] text-slate-450 uppercase font-semibold block mb-1">Brief Statement & Qualifications Summary</label>
                        <textarea
                          rows={3}
                          value={formData.letter}
                          onChange={(e) => handleFieldChange('letter', e.target.value)}
                          placeholder="Briefly state key projects (Riyadh metro, high-rise frames, infrastructure ductbanks) supervised..."
                          className="w-full bg-[#050B16]/50 border border-white/10 rounded p-2.5 outline-none focus:border-brand-gold text-white text-xs font-light resize-none placeholder-slate-500"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-slate-450 uppercase font-semibold block mb-1">Paste Resume (CV) Plain Text Details *</label>
                        <textarea
                          rows={4}
                          value={formData.resumeText}
                          onChange={(e) => handleFieldChange('resumeText', e.target.value)}
                          placeholder="Paste educational degrees, work chronology details, NEBOSH stats here..."
                          className={`w-full bg-[#050B16]/50 border rounded p-2.5 outline-none text-white text-xs font-mono resize-none placeholder-slate-500 transition-all ${
                            errors.resumeText ? 'border-red-500/50 focus:border-red-500 bg-red-500/5' : 'border-white/10 focus:border-brand-gold'
                          }`}
                        />
                        {errors.resumeText && (
                          <p className="text-[10px] text-red-400 mt-1 font-sans font-medium">{errors.resumeText}</p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#C5A059] hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold py-3.5 rounded text-[11px] uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Application</span>
                      </button>

                    </form>
                  )}

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
