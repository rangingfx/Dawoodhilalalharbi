/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { PROJECTS_DATA } from '../data';
import { PROJECTS_AR } from '../dataAr';
import { useLanguage } from '../context/LanguageContext';
import Breadcrumbs from '../components/Breadcrumbs';
import { MapPin, Calendar, Clock, CheckCircle, ChevronRight, User, AlertCircle, FileText } from 'lucide-react';

interface ProjectsViewProps {
  currentUrl: string;
  onNavigate: (hash: string) => void;
}

export default function ProjectsView({ currentUrl, onNavigate }: ProjectsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const { lang, t } = useLanguage();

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

  const categoryLabels: Record<string, string> = {
    all: t('All Projects', 'جميع المشاريع'),
    civil: t('Civil Structures', 'الهياكل المدنية'),
    infrastructure: t('Wet/Dry Utilities', 'شبكات البنية التحتية'),
    industrial: t('Industrial Logistics', 'المشاريع الصناعية'),
    mep: t('MEP Integration', 'الأعمال الكهروميكانيكية'),
    roads: t('Asphalt & Roads', 'الطرق والأسفلت'),
    general: t('General Works', 'الأعمال العامة')
  };

  const categoryFilters = Object.keys(categoryLabels).map(value => ({ value, label: categoryLabels[value] }));

  const filteredProjects = selectedCategory === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === selectedCategory);

  const activeProject = PROJECTS_DATA.find(p => p.id === activeProjectId);
  const activeProjectAr = activeProject ? PROJECTS_AR[activeProject.id] : undefined;

  return (
    <div className="bg-white min-h-screen text-brand-blue font-sans">

      <div className="bg-brand-blue pt-16 pb-12 relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
            alt={t("Saudi Arabia major infrastructure construction development", "مشاريع البنية التحتية في المملكة")}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/95 via-brand-blue-mid/90 to-brand-green-dark/80"></div>
        </div>
        <div className="relative z-10 space-y-3 px-4">
          <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest font-heading block">
            {t('Saudi Arabia Track Record', 'سجل الإنجاز في المملكة')}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {activeProject
              ? (lang === 'ar' && activeProjectAr ? activeProjectAr.title : activeProject.title)
              : t('MAJOR SIGNATURE HANDOVERS', 'أبرز المشاريع المنفذة')}
          </h1>
          <p className="text-xs text-blue-100/90 max-w-xl mx-auto uppercase tracking-wide">
            {activeProject
              ? (lang === 'ar' && activeProjectAr ? activeProjectAr.location : activeProject.location)
              : t('Grade 1 Civil, Roadway, and Industrial Projects Completed Across the Kingdom', 'مشاريع مدنية وصناعية وطرق منفذة بأعلى معايير الدرجة الأولى')}
          </p>
        </div>
      </div>

      <Breadcrumbs
        paths={
          activeProject
            ? [
                { label: t("All Projects", "جميع المشاريع"), hash: "#/projects" },
                { label: lang === 'ar' && activeProjectAr ? activeProjectAr.title : activeProject.title }
              ]
            : [{ label: t("Project Showcases", "معرض المشاريع") }]
        }
      />

      {activeProject ? (
        <section className="py-12 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <button
              onClick={closeProjectDetails}
              className="inline-flex items-center gap-2 text-xs font-bold text-brand-blue hover:text-brand-green border border-slate-200 hover:border-brand-green px-4 py-2 rounded-lg mb-8 uppercase transition cursor-pointer bg-brand-surface"
            >
              <span>{t('← Back to All Projects Grid', '→ العودة إلى قائمة المشاريع')}</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

              <div className="lg:col-span-8 space-y-10">

                <div className="h-80 md:h-[450px] rounded-2xl overflow-hidden relative shadow-lg border border-slate-200">
                  <img
                    src={activeProject.image}
                    alt={lang === 'ar' && activeProjectAr ? activeProjectAr.title : activeProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/50 to-transparent"></div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-brand-blue font-heading uppercase">
                    {t('Technical Scope of Works', 'النطاق الفني للأعمال')}
                  </h3>
                  <div className="h-1 w-16 bg-brand-green rounded"></div>
                  <p className="text-sm text-slate-600">
                    {t(
                      'The mechanical, material, and civil parameters executed by our project crews for this contract include:',
                      'شملت الأعمال المدنية والفنية والميكانيكية المنفذة من قبل فرقنا في هذا المشروع:'
                    )}
                  </p>

                  <div className="space-y-3 pt-2">
                    {(lang === 'ar' && activeProjectAr ? activeProjectAr.scopeOfWork : activeProject.scopeOfWork).map((scope, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-4 bg-brand-surface border border-slate-200 rounded-xl">
                        <CheckCircle className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                        <span className="text-xs text-brand-blue leading-relaxed font-medium">{scope}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <h4 className="text-brand-blue font-bold text-sm uppercase tracking-wide font-heading">
                    {t('Project Deliverables & Safety Outcomes', 'مخرجات المشروع ونتائج السلامة')}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(lang === 'ar' && activeProjectAr ? activeProjectAr.highlights : activeProject.highlights).map((hil, idx) => (
                      <div key={idx} className="p-4 border rounded-xl bg-emerald-50 border-emerald-200 flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                        <p className="text-xs text-slate-700 leading-snug">{hil}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              <div className="lg:col-span-4 space-y-8">

                <div className="bg-brand-blue rounded-xl p-6 text-white shadow-xl space-y-4 relative overflow-hidden">
                  <h4 className="text-emerald-300 text-xs font-bold uppercase tracking-widest font-heading border-b border-white/15 pb-2">
                    {t('Executive Deliverables', 'البيانات التنفيذية')}
                  </h4>

                  <div className="space-y-4 text-xs">

                    <div className="flex items-start gap-3">
                      <User className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-blue-200 text-[10px] uppercase font-semibold">{t('Contracting Client', 'الجهة المالكة / العميل')}</div>
                        <div className="text-white font-medium text-sm mt-0.5">{lang === 'ar' && activeProjectAr ? activeProjectAr.client : activeProject.client}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-blue-200 text-[10px] uppercase font-semibold">{t('Location Zone', 'الموقع')}</div>
                        <div className="text-white font-medium text-sm mt-0.5">{lang === 'ar' && activeProjectAr ? activeProjectAr.location : activeProject.location}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Calendar className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-blue-200 text-[10px] uppercase font-semibold">{t('Calendar Year', 'سنة التنفيذ')}</div>
                        <div className="text-white font-medium text-sm mt-0.5 tabular-nums">{activeProject.year}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-blue-200 text-[10px] uppercase font-semibold">{t('Scheduled Duration', 'مدة التنفيذ')}</div>
                        <div className="text-white font-medium text-sm mt-0.5">{lang === 'ar' && activeProjectAr ? activeProjectAr.duration : activeProject.duration}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-blue-200 text-[10px] uppercase font-semibold">{t('Operational Status', 'حالة المشروع')}</div>
                        <span className="inline-block text-emerald-300 text-xs font-bold uppercase tracking-wider mt-0.5">
                          {lang === 'ar' && activeProjectAr ? activeProjectAr.status : activeProject.status}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="bg-brand-surface border border-slate-200 p-6 rounded-xl space-y-4 text-center">
                  <div className="w-10 h-10 bg-emerald-50 text-brand-green border border-emerald-200 rounded-full flex items-center justify-center mx-auto">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-blue text-xs uppercase font-heading">
                      {t('Need Similar Civil Works?', 'هل تحتاج أعمالاً مماثلة؟')}
                    </h5>
                    <p className="text-[11px] text-slate-600 leading-relaxed mt-1">
                      {t(
                        'Our engineering division can draft complete subgrade excavations or complex concrete foundations similar to this profile.',
                        'يمكن لقسمنا الهندسي إعداد دراسة وعرض سعر متكامل لأعمال مماثلة لهذا المشروع.'
                      )}
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate('#/contact')}
                    className="w-full bg-brand-green hover:bg-brand-green-dark text-white font-bold text-xs uppercase py-3 rounded-lg transition-all cursor-pointer font-heading shadow-sm"
                  >
                    {t('Send Tender Brief', 'إرسال ملخص المشروع')}
                  </button>
                </div>

              </div>

            </div>

          </div>
        </section>
      ) : (
        <section className="py-16 bg-brand-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="flex flex-wrap items-center justify-center gap-2 mb-12 border-b border-slate-200 pb-6">
              {categoryFilters.map(filter => (
                <button
                  key={filter.value}
                  onClick={() => setSelectedCategory(filter.value)}
                  className={`px-4 py-2 border rounded-lg text-xs font-semibold tracking-wide uppercase transition-all duration-200 font-heading cursor-pointer whitespace-nowrap ${
                    selectedCategory === filter.value
                      ? 'bg-brand-green border-brand-green text-white shadow-sm'
                      : 'bg-white border-slate-200 text-brand-blue hover:text-brand-green hover:border-brand-green/40'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map(project => {
                const ar = PROJECTS_AR[project.id];
                const title = lang === 'ar' && ar ? ar.title : project.title;
                const location = lang === 'ar' && ar ? ar.location : project.location;
                const client = lang === 'ar' && ar ? ar.client : project.client;
                const scope = lang === 'ar' && ar ? ar.scopeOfWork[0] : project.scopeOfWork[0];

                return (
                  <div
                    key={project.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-brand-green/40 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="h-52 overflow-hidden relative">
                        <img
                          src={project.image}
                          alt={title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/85 via-brand-blue/20 to-transparent"></div>
                        <span className="absolute bottom-3 start-3 text-emerald-300 text-[9px] font-bold tracking-widest uppercase">
                          {categoryLabels[project.category] || project.category}
                        </span>
                        <span className="absolute bottom-3 end-3 text-[10px] text-white flex items-center gap-1 font-heading">
                          <MapPin className="w-3.5 h-3.5 text-emerald-300" />
                          <span>{location.split(/[،,]/)[0]}</span>
                        </span>
                      </div>

                      <div className="p-5 space-y-2.5">
                        <h3 className="text-brand-blue text-md font-bold uppercase font-heading group-hover:text-brand-green transition-colors">
                          {title}
                        </h3>

                        <div className="text-[10px] text-slate-600 font-semibold uppercase tracking-wider">
                          {t('Client:', 'العميل:')} <strong className="text-brand-blue font-semibold">{client}</strong>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                          {scope}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <button
                        onClick={() => selectProject(project.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-green hover:text-brand-blue-light uppercase tracking-wide cursor-pointer transition-colors"
                      >
                        <span>{t('Load Full Scope', 'عرض التفاصيل الكاملة')}</span>
                        <ChevronRight className="w-4 h-4 shrink-0 transition-all group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-16">
                <p className="text-slate-500 text-sm font-heading">
                  {t('No projects listed under this category currently.', 'لا توجد مشاريع مدرجة تحت هذا التصنيف حالياً.')}
                </p>
              </div>
            )}

          </div>
        </section>
      )}

    </div>
  );
}
