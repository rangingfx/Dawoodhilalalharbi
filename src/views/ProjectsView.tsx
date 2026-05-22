/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { PROJECTS_DATA } from '../data';
import Breadcrumbs from '../components/Breadcrumbs';
import { MapPin, Calendar, Clock, CheckCircle, X, ChevronRight, User, AlertCircle, FileText } from 'lucide-react';

interface ProjectsViewProps {
  currentUrl: string;
  onNavigate: (hash: string) => void;
}

export default function ProjectsView({ currentUrl, onNavigate }: ProjectsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  // Handle Dynamic Direct Project Deep-Linking
  useEffect(() => {
    const parseProjectQuery = () => {
      const hash = window.location.hash;
      if (hash.includes('?')) {
        const queryStr = hash.split('?')[1];
        const params = new URLSearchParams(queryStr);
        const projectId = params.get('id');
        if (projectId && PROJECTS_DATA.some(p => p.id === projectId)) {
          setActiveProjectId(projectId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }
      setActiveProjectId(null);
    };

    parseProjectQuery();
    window.addEventListener('hashchange', parseProjectQuery);
    return () => window.removeEventListener('hashchange', parseProjectQuery);
  }, [currentUrl]);

  const selectProject = (id: string) => {
    window.location.hash = `#/projects?id=${id}`;
  };

  const closeProjectDetails = () => {
    window.location.hash = '#/projects';
  };

  // Categories mapping
  const categoryFilters = [
    { value: 'all', label: 'All Projects' },
    { value: 'civil', label: 'Civil Structures' },
    { value: 'infrastructure', label: 'Wet/Dry Utilities' },
    { value: 'industrial', label: 'Industrial Logistics' },
    { value: 'mep', label: 'MEP Integration' },
    { value: 'roads', label: 'Asphalt & Roads' },
    { value: 'general', label: 'General Works' }
  ];

  // Filter projects dataset based on selection
  const filteredProjects = selectedCategory === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === selectedCategory);

  const activeProject = PROJECTS_DATA.find(p => p.id === activeProjectId);

  return (
    <div className="bg-transparent min-h-screen text-slate-200 font-sans">
      
      {/* Visual Subpage Jumbotron Banner */}
      <div className="bg-[#050B16]/60 pt-16 pb-12 relative overflow-hidden text-center text-white border-b border-white/5 backdrop-blur-md">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
            alt="Saudi Arabia major infrastructure construction development"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#050B16]/85"></div>
        </div>
        <div className="relative z-10 space-y-3">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
            Saudi Arabia Track Record
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {activeProject ? activeProject.title : "MAJOR SIGNATURE HANDOVERS"}
          </h1>
          <p className="text-xs text-slate-300 max-w-xl mx-auto uppercase tracking-wide">
            {activeProject ? activeProject.location : "Grade 1 Civil, Roadway, and Industrial Projects Completed Across the Kingdom"}
          </p>
        </div>
      </div>

      <Breadcrumbs
        paths={
          activeProject
            ? [{ label: "All Projects", hash: "#/projects" }, { label: activeProject.title }]
            : [{ label: "Project Showcases" }]
        }
      />

      {activeProject ? (
        /* ----- A. SINGLE PROJECT TECHNICAL DETAIL VIEW ----- */
        <section className="py-12 bg-transparent border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <button
              onClick={closeProjectDetails}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white border border-white/10 hover:border-brand-gold px-4 py-2 rounded mb-8 uppercase transition cursor-pointer bg-white/5 backdrop-blur-sm"
            >
              <span>← Back to All Projects Grid</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Left Column: Image, Detailed Scope of Works and Highlights */}
              <div className="lg:col-span-8 space-y-10">
                
                {/* Full Resolution Banner */}
                <div className="h-80 md:h-[450px] rounded-2xl overflow-hidden relative shadow-lg">
                  <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>

                {/* Scope of works section */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white font-heading uppercase">
                    Technical Scope of Works
                  </h3>
                  <div className="h-1 w-16 bg-brand-gold rounded"></div>
                  <p className="text-sm text-slate-300 font-light">
                    The mechanical, material, and civil parameters executed by our project crews for this contract include:
                  </p>
                  
                  <div className="space-y-3 pt-2">
                    {activeProject.scopeOfWork.map((scope, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3.5 bg-white/5 border-l-4 border-brand-gold rounded-r-lg border-y border-r border-white/5 backdrop-blur-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-200 leading-relaxed font-medium">{scope}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highlights and Standards */}
                <div className="space-y-4 pt-4">
                  <h4 className="text-white font-bold text-sm uppercase tracking-wide font-heading">
                    Project Deliverables & Safety Outcomes
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeProject.highlights.map((hil, idx) => (
                      <div key={idx} className="p-4 border rounded-lg bg-emerald-500/5 border-emerald-500/20 flex items-start gap-3 backdrop-blur-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <p className="text-xs text-slate-300 font-light leading-snug">{hil}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Key Contract Parameters Sidebar */}
              <div className="lg:col-span-4 space-y-8">
                
                {/* Executive facts box */}
                <div className="glass-panel rounded-xl p-6 border border-white/10 text-white shadow-xl space-y-4 relative overflow-hidden bg-white/5 backdrop-blur-xl animate-in fade-in">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/10 rounded-full blur-2xl pointer-events-none"></div>
                  
                  <h4 className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading border-b border-white/5 pb-2">
                    Executive Deliverables
                  </h4>

                  <div className="space-y-4 text-xs font-light">
                    
                    <div className="flex items-start gap-3">
                      <User className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <div>
                        <div className="text-slate-400 text-[10px] uppercase font-semibold">Contracting Client</div>
                        <div className="text-white font-medium text-sm mt-0.5">{activeProject.client}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <div>
                        <div className="text-slate-400 text-[10px] uppercase font-semibold">Location Zone</div>
                        <div className="text-white font-medium text-sm mt-0.5">{activeProject.location}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Calendar className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <div>
                        <div className="text-slate-400 text-[10px] uppercase font-semibold">Calendar Year</div>
                        <div className="text-white font-medium text-sm mt-0.5">{activeProject.year}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <div>
                        <div className="text-slate-400 text-[10px] uppercase font-semibold">Scheduled Duration</div>
                        <div className="text-white font-medium text-sm mt-0.5">{activeProject.duration}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <div>
                        <div className="text-slate-400 text-[10px] uppercase font-semibold">Operational Status</div>
                        <span className="inline-block bg-emerald-500 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded mt-1">
                          {activeProject.status}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Specialized RFP call */}
                <div className="glass-panel border border-white/10 p-6 rounded-xl space-y-4 text-center bg-white/5 backdrop-blur-sm">
                  <div className="w-10 h-10 bg-[#050B16] text-[#C5A059] border border-white/10 rounded-full flex items-center justify-center mx-auto shadow">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-xs uppercase font-heading">Need Similar Civil Works?</h5>
                    <p className="text-[11px] text-slate-350 leading-relaxed mt-1">
                      Our engineering division can draft complete subgrade excavations or complex concrete foundations similar to this profile.
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate('#/contact')}
                    className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold text-xs uppercase py-3 rounded transition-all cursor-pointer font-heading"
                  >
                    Send Tender Brief
                  </button>
                </div>

              </div>

            </div>

          </div>
        </section>
      ) : (
        /* ----- B. INTERACTIVE MASONRY PROJECT DIRECTORY ----- */
        <section className="py-16 bg-transparent border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Filter Toggle Buttons Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-12 border-b border-white/5 pb-6">
              {categoryFilters.map(filter => (
                <button
                  key={filter.value}
                  onClick={() => setSelectedCategory(filter.value)}
                  className={`px-4 py-2 border rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-300 font-heading cursor-pointer ${
                    selectedCategory === filter.value
                      ? 'bg-[#C5A059] border-[#C5A059] text-brand-navy font-bold hover:bg-[#C5A059]/90 shadow-md'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:text-brand-gold hover:border-brand-gold/20 backdrop-blur-sm'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {/* Responsive Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map(project => (
                <div
                  key={project.id}
                  className="glass-panel border border-white/10 rounded-xl overflow-hidden hover:shadow-xl hover:border-brand-gold/30 transition-all duration-300 flex flex-col justify-between group bg-white/5 backdrop-blur-md"
                >
                  <div>
                    {/* Visual with category tag */}
                    <div className="h-52 overflow-hidden relative">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <span className="absolute bottom-3 left-3 bg-brand-gold text-brand-navy text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded">
                        {project.category}
                      </span>
                      <span className="absolute bottom-3 right-3 text-[10px] text-slate-300 flex items-center gap-1 bg-black/40 px-2 py-0.5 rounded font-heading">
                        <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                        <span>{project.location.split(',')[0]}</span>
                      </span>
                    </div>

                    <div className="p-5 space-y-2.5">
                      <h3 className="text-white text-md font-bold uppercase font-heading group-hover:text-brand-gold transition-colors">
                        {project.title}
                      </h3>
                      
                      <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                        Client: <strong className="text-white font-medium">{project.client}</strong>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed font-light line-clamp-2">
                        {project.scopeOfWork[0]}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <button
                      onClick={() => selectProject(project.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold group-hover:text-white uppercase tracking-wide cursor-pointer"
                    >
                      <span>Load Full Scope</span>
                      <ChevronRight className="w-4 h-4 shrink-0 transition-all group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-16">
                <p className="text-slate-400 text-sm font-heading">No projects listed under this category currently.</p>
              </div>
            )}

          </div>
        </section>
      )}

    </div>
  );
}
