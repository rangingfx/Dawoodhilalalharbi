/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { COMPANY_PROFILE, SERVICES_DATA, PROJECTS_DATA } from '../data';
import { COMPANY_PROFILE_AR, SERVICES_AR, PROJECTS_AR } from '../dataAr';
import { useLanguage } from '../context/LanguageContext';
import IconResolver from '../components/IconResolver';
import { ArrowRight, CheckCircle, Shield, Award, MapPin, ExternalLink, Download, Phone } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (hash: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const { lang, t } = useLanguage();
  const featuredProjects = PROJECTS_DATA.slice(0, 3);
  const previewServices = SERVICES_DATA.slice(0, 3);

  const handleDownloadProfile = () => {
    alert(
      t(
        "Downloading Dawood Hilal General Contracting Corporate Profile (PDF)!\nIn actual deployment, this downloads our high-resolution Arabic-English corporate catalog.",
        "جارٍ تحميل الملف التعريفي لمؤسسة داود هلال الحربي للمقاولات العامة (PDF) باللغتين العربية والإنجليزية."
      )
    );
  };

  return (
    <div className="bg-white min-h-screen text-brand-blue font-sans">

      {/* 1. Hero Block */}
      <section className="relative bg-brand-blue min-h-[88vh] flex items-center justify-center pt-16 pb-16 overflow-hidden">

        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop"
            alt={t("Saudi Arabia major infrastructure construction", "مشاريع البنية التحتية في المملكة العربية السعودية")}
            className="w-full h-full object-cover opacity-20 object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/95 via-brand-blue-mid/90 to-brand-green-dark/80"></div>
          <div className="absolute -top-32 -start-32 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-32 end-0 w-96 h-96 bg-sky-400/15 rounded-full blur-3xl pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-start">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-emerald-300 text-xs font-semibold tracking-wider uppercase font-heading">
                <Shield className="w-3.5 h-3.5 shrink-0" />
                <span>{t('MOMRA First Grade Contractor', 'مقاول مصنف درجة أولى لدى وزارة البلديات')}</span>
              </div>

              {lang === 'ar' ? (
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading tracking-tight leading-tight">
                  نبني <span className="brand-gradient-text">البنية التحتية</span> الحديثة في المملكة العربية السعودية
                </h1>
              ) : (
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading tracking-tight leading-tight uppercase">
                  BUILDING THE HEROIC <span className="brand-gradient-text">INFRASTRUCTURE</span> OF SAUDI ARABIA
                </h1>
              )}

              <p className="text-base sm:text-lg text-blue-50/90 max-w-2xl leading-relaxed font-light">
                {lang === 'ar'
                  ? `${COMPANY_PROFILE_AR.tagline}. شريكك الموثوق في المقاولات العامة بخبرة تتجاوز ${COMPANY_PROFILE.stats.yearsOfExperience} عاماً في التميز الهندسي والإنشائي.`
                  : `${COMPANY_PROFILE.tagline}. Partner with a premier Saudi general contracting provider with over ${COMPANY_PROFILE.stats.yearsOfExperience} years of proven civil engineering excellence.`}
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-2">
                <button
                  onClick={() => onNavigate('#/contact')}
                  className="w-full sm:w-auto bg-brand-green hover:bg-brand-green-light text-white font-bold text-sm uppercase px-8 py-4 rounded-lg shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>{t('Inquire Tender / RFP', 'اطلب عرض سعر / مناقصة')}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>

                <button
                  onClick={handleDownloadProfile}
                  className="w-full sm:w-auto border border-white/40 hover:border-white hover:bg-white/15 text-white font-bold text-sm uppercase px-8 py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer bg-white/10 whitespace-nowrap"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>{t('Download Profile', 'تحميل الملف التعريفي')}</span>
                </button>
              </div>

              <div className="pt-6 border-t border-white/15 flex flex-wrap items-center gap-3 justify-center lg:justify-start text-xs text-blue-100/85 font-heading">
                <span className="uppercase text-[10px] tracking-wider text-emerald-300 font-semibold">
                  {t('Classified & Certified:', 'مصنف ومعتمد:')}
                </span>
                <span>ISO 9001:2015</span>
                <span aria-hidden="true">·</span>
                <span>ISO 45001:2018</span>
                <span aria-hidden="true">·</span>
                <span>ISO 14001:2015</span>
              </div>
            </div>

            {/* Corporate Statistics Card */}
            <div className="lg:col-span-5 w-full max-w-sm mx-auto bg-white border border-slate-200 p-6 rounded-2xl shadow-2xl relative">
              <div className="text-center pb-4 border-b border-slate-200">
                <h3 className="text-brand-blue text-md font-bold uppercase tracking-wide font-heading">
                  {t('Corporate Statistics', 'إحصائيات المؤسسة')}
                </h3>
                <p className="text-xs text-brand-green uppercase tracking-widest font-heading font-semibold mt-0.5">
                  {t('Operational Pedigree', 'سجل الإنجاز التشغيلي')}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 text-center">
                <div className="p-3 bg-brand-surface rounded-lg border border-slate-200/80">
                  <div className="text-2xl font-black font-heading text-brand-blue tabular-nums">
                    {COMPANY_PROFILE.stats.yearsOfExperience}+
                  </div>
                  <div className="text-[10px] text-slate-600 uppercase font-medium mt-0.5">
                    {t('Years in KSA', 'عاماً في المملكة')}
                  </div>
                </div>
                <div className="p-3 bg-brand-surface rounded-lg border border-slate-200/80">
                  <div className="text-2xl font-black font-heading text-brand-green tabular-nums">
                    {COMPANY_PROFILE.stats.completedProjects}+
                  </div>
                  <div className="text-[10px] text-slate-600 uppercase font-medium mt-0.5">
                    {t('Major Sites Done', 'مشروع رئيسي مكتمل')}
                  </div>
                </div>
                <div className="p-3 bg-brand-surface rounded-lg border border-slate-200/80">
                  <div className="text-2xl font-black font-heading text-brand-blue-light tabular-nums">
                    {COMPANY_PROFILE.stats.heavyEquipmentFleet}+
                  </div>
                  <div className="text-[10px] text-slate-600 uppercase font-medium mt-0.5">
                    {t('Machinery Fleet', 'معدة ثقيلة')}
                  </div>
                </div>
                <div className="p-3 bg-brand-surface rounded-lg border border-slate-200/80">
                  <div className="text-2xl font-black font-heading text-brand-green tabular-nums">
                    {COMPANY_PROFILE.stats.safeManHours}
                  </div>
                  <div className="text-[10px] text-slate-600 uppercase font-medium mt-0.5">
                    {t('Safe Man Hours', 'ساعة عمل آمنة')}
                  </div>
                </div>
              </div>

              <div className="mt-6 p-3.5 bg-emerald-50 border border-emerald-200/80 rounded-lg text-xs text-brand-blue">
                <div className="font-semibold text-brand-green uppercase tracking-wider text-center text-[10px] mb-1">
                  {t('Saudi National Compliance', 'الامتثال الوطني السعودي')}
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-700">{t('Local Content Rate:', 'نسبة المحتوى المحلي:')}</span>
                  <span className="font-mono text-brand-green font-bold tabular-nums">{COMPANY_PROFILE.stats.localContentRate}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Vision 2030 Alignment */}
      <section className="bg-brand-surface py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-12 relative overflow-hidden shadow-sm">
            <div className="absolute end-0 top-0 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4">
                <div className="text-brand-green text-xs font-bold uppercase tracking-wide font-heading">
                  {t('National Strategic Alignment', 'التوافق الاستراتيجي الوطني')}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading uppercase text-brand-blue">
                  {t("PARTNERING WITH THE KINGDOM'S VISION 2030 SUCCESS", 'شريك فاعل في تحقيق مستهدفات رؤية المملكة 2030')}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {lang === 'ar' ? COMPANY_PROFILE_AR.vision2030Alignment : COMPANY_PROFILE.vision2030Alignment}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                  <div className="flex items-center gap-2.5 text-slate-700 font-medium">
                    <CheckCircle className="w-4 h-4 text-brand-green shrink-0" />
                    <span>{t('Active supplier for mega gigaproject foundations', 'مقاول منفذ لأساسات المشاريع الوطنية الكبرى')}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-700 font-medium">
                    <CheckCircle className="w-4 h-4 text-brand-green shrink-0" />
                    <span>{t('Highly dedicated to Saudi engineering talent', 'التزام قوي بدعم الكفاءات الهندسية السعودية')}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-700 font-medium">
                    <CheckCircle className="w-4 h-4 text-brand-green shrink-0" />
                    <span>{t('Utilizes local supply routes for structural elements', 'الاعتماد على سلاسل الإمداد والمواد المحلية')}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-700 font-medium">
                    <CheckCircle className="w-4 h-4 text-brand-green shrink-0" />
                    <span>{t('Grade 1 certified general construction processes', 'عمليات تنفيذ معتمدة وفق تصنيف الدرجة الأولى')}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 border border-emerald-200 p-6 rounded-xl bg-emerald-50/70 text-center space-y-4">
                <div className="text-xs text-brand-blue-light uppercase tracking-widest font-heading font-semibold">
                  {t('Localization Rate', 'معدل التوطين والمحتوى المحلي')}
                </div>
                <div className="text-5xl font-extrabold text-brand-green leading-none font-heading tracking-tight tabular-nums">62%</div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {t(
                    'Reflecting our high operational investment back into local Saudi resources, materials, and machinery networks.',
                    'يعكس استثمارنا التشغيلي العالي في الموارد والمواد الوطنية وشبكات المعدات المحلية داخل المملكة.'
                  )}
                </p>
                <button
                  onClick={() => onNavigate('#/about')}
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-blue hover:text-brand-green uppercase transition-colors cursor-pointer"
                >
                  <span>{t('Explore Heritage', 'اكتشف مسيرتنا')}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Services Preview */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs text-brand-green font-bold uppercase tracking-widest font-heading mb-2">
              {t('Corporate Capabilities', 'قدرات المؤسسة')}
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-brand-blue font-heading uppercase">
              {t('PREMIUM CONTRACTING SERVICES', 'خدمات المقاولات المتخصصة')}
            </p>
            <div className="h-1 w-16 bg-brand-green mx-auto mt-4 rounded"></div>
            <p className="text-sm text-slate-600 mt-4 leading-relaxed">
              {t(
                'We own and operate an advanced mechanical inventory, enabling us to deliver turnkey solutions from preliminary earthworks to complicated building handovers.',
                'نمتلك وندير أسطولاً حديثاً من المعدات الثقيلة، مما يمكننا من تقديم حلول متكاملة من الأعمال الترابية الأولية وحتى تسليم المشاريع المعقدة.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {previewServices.map((service) => {
              const ar = SERVICES_AR[service.id];
              const title = lang === 'ar' && ar ? ar.title : service.title;
              const category = lang === 'ar' && ar ? ar.category : service.category;
              const shortDesc = lang === 'ar' && ar ? ar.shortDesc : service.shortDesc;

              return (
                <div
                  key={service.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-brand-green/40 transition-all duration-300 flex flex-col group"
                >
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={service.image}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 via-brand-blue/20 to-transparent"></div>
                    <span className="absolute bottom-4 start-4 text-emerald-200 text-[10px] font-bold tracking-widest uppercase">
                      {category}
                    </span>
                  </div>

                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 mb-1">
                        <div className="p-2 bg-emerald-50 text-brand-green border border-emerald-100 rounded-lg shrink-0">
                          <IconResolver name={service.iconName} className="w-5 h-5 shrink-0" />
                        </div>
                        <h3 className="text-brand-blue text-lg font-bold font-heading uppercase group-hover:text-brand-green transition-colors duration-200">
                          {title}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {shortDesc}
                      </p>
                    </div>

                    <button
                      onClick={() => onNavigate(`#/services?id=${service.id}`)}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-brand-green hover:text-brand-blue-light uppercase tracking-wide self-start transition-colors duration-200 pt-2 cursor-pointer"
                    >
                      <span>{t('Full Specifications', 'المواصفات الكاملة')}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('#/services')}
              className="inline-flex items-center gap-3 bg-brand-blue hover:bg-brand-blue-light text-white font-bold text-xs uppercase px-7 py-3.5 rounded-lg transition-all shadow cursor-pointer font-heading"
            >
              <span>{t('View All 10 Services', 'عرض جميع الخدمات (10)')}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. Featured Projects */}
      <section className="py-20 bg-brand-blue text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/2 start-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 end-1/4 w-80 h-80 bg-sky-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest font-heading block mb-2">
                {t('Operational Highlights', 'أبرز الإنجازات الميدانية')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading uppercase">
                {t('FEATURED INFRASTRUCTURE SHOWCASE', 'مشاريع البنية التحتية المميزة')}
              </h2>
              <div className="h-1 w-20 bg-emerald-400 mt-4 rounded"></div>
              <p className="text-xs text-blue-100/85 mt-4 leading-relaxed">
                {t(
                  'Explore our successful civil handovers across Riyadh, Jubail, Eastern Province, and complex remote desert sectors in NEOM.',
                  'استعرض مشاريعنا المنفذة في الرياض، والجبيل، والمنطقة الشرقية، ومشاريع نيوم الكبرى.'
                )}
              </p>
            </div>

            <button
              onClick={() => onNavigate('#/projects')}
              className="bg-brand-green hover:bg-brand-green-light text-white font-bold text-xs uppercase px-6 py-3 rounded-lg transition-all shrink-0 cursor-pointer font-heading shadow"
            >
              {t('Browse All Projects', 'تصفح جميع المشاريع')}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => {
              const ar = PROJECTS_AR[project.id];
              const title = lang === 'ar' && ar ? ar.title : project.title;
              const status = lang === 'ar' && ar ? ar.status : project.status;
              const location = lang === 'ar' && ar ? ar.location : project.location;
              const client = lang === 'ar' && ar ? ar.client : project.client;
              const scope = lang === 'ar' && ar ? ar.scopeOfWork[0] : project.scopeOfWork[0];

              return (
                <div
                  key={project.id}
                  className="bg-white rounded-xl overflow-hidden border border-white/15 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between h-full group"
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
                      <span className="absolute bottom-4 start-4 text-emerald-300 text-[10px] font-bold tracking-widest uppercase">
                        {status}
                      </span>
                      <span className="absolute bottom-4 end-4 text-xs text-white flex items-center gap-1 font-heading">
                        <MapPin className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                        <span>{location.split(/[،,]/)[0]}</span>
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="text-brand-blue text-md font-bold uppercase font-heading group-hover:text-brand-green transition-colors duration-200">
                        {title}
                      </h3>

                      <div className="flex justify-between items-center gap-2 text-xs text-slate-600 py-2 border-y border-slate-100">
                        <span className="truncate">{t('Client:', 'العميل:')} <strong className="text-brand-blue font-semibold">{client}</strong></span>
                        <span className="tabular-nums font-medium shrink-0">{project.year}</span>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {scope}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button
                      onClick={() => onNavigate(`#/projects?id=${project.id}`)}
                      className="inline-flex items-center gap-2 text-xs font-bold text-brand-green hover:text-brand-blue-light uppercase tracking-wide cursor-pointer transition-colors"
                    >
                      <span>{t('View Technical Scope', 'عرض النطاق الفني')}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="bg-white py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-6 space-y-6">
              <span className="text-brand-green text-xs font-bold uppercase tracking-widest font-heading block">
                {t('Corporate Credentials', 'الاعتمادات المؤسسية')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue font-heading uppercase leading-tight">
                {t('WHY LEADING SAUDI ENTITIES CHOOSE DAWOOD HILAL', 'لماذا تختار الجهات السعودية الرائدة داود هلال الحربي')}
              </h2>
              <div className="h-1 w-16 bg-brand-green rounded"></div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {t(
                  'Our reputation is built on high compliance, transparency, and a solid safety record. We treat every civil concrete pour or infrastructure trench as part of our commitment to KSA infrastructure success.',
                  'تستند سمعتنا إلى الامتثال التام، والشفافية، وسجل السلامة المتميز. نتعامل مع كل مشروع إنشائي أو شبكة مرافق كالتزام حقيقي بنجاح البنية التحتية في المملكة.'
                )}
              </p>

              <div className="space-y-4 pt-2">

                <div className="flex gap-4 p-4 bg-brand-surface border border-slate-200 rounded-xl hover:border-brand-green/40 transition-all duration-300">
                  <div className="p-2.5 bg-white text-brand-green border border-emerald-100 rounded-lg self-start shrink-0 shadow-sm">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-brand-blue font-bold text-sm uppercase tracking-wide">
                      {t('MOMRA Grade 1 Contractor', 'مقاول درجة أولى لدى وزارة البلديات')}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {t(
                        'Officially classified by the Saudi Ministry of Municipal & Rural Affairs for executing large-scale structural development agreements.',
                        'مصنف رسمياً من وزارة البلديات والإسكان لتنفيذ مشاريع التطوير الإنشائية والبنية التحتية الكبرى.'
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-brand-surface border border-slate-200 rounded-xl hover:border-brand-green/40 transition-all duration-300">
                  <div className="p-2.5 bg-white text-brand-blue-light border border-sky-100 rounded-lg self-start shrink-0 shadow-sm">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-brand-blue font-bold text-sm uppercase tracking-wide">
                      {t('Elite Safety System (ISO 45001)', 'نظام سلامة متميز (ISO 45001)')}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {t(
                        'Maintaining an outstanding safety record across millions of active hours, conforming to strict global guidelines.',
                        'نحافظ على سجل سلامة متميز عبر ملايين ساعات العمل، بما يتوافق مع أشد المعايير العالمية.'
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-brand-surface border border-slate-200 rounded-xl hover:border-brand-green/40 transition-all duration-300">
                  <div className="p-2.5 bg-white text-brand-green border border-emerald-100 rounded-lg self-start shrink-0 shadow-sm">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-brand-blue font-bold text-sm uppercase tracking-wide">
                      {t('In-House Heavy Equipment Fleet', 'أسطول معدات ثقيلة مملوك بالكامل')}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {t(
                        'Over 220 certified crawlers, graders, dumpers, and cranes, ensuring rapid deployment and zero equipment downtime.',
                        'أكثر من 220 معدة معتمدة تشمل الحفارات والجرافات والممهدات والرافعات لضمان سرعة الحشد واستمرارية العمل.'
                      )}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 relative z-10 space-y-6 shadow-xl">
                <div className="relative h-64 rounded-xl overflow-hidden shadow">
                  <img
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop"
                    alt={t("General contracting process inspection", "فحص جودة الأعمال الإنشائية")}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/85 via-brand-blue/20 to-transparent"></div>
                  <div className="absolute bottom-4 start-4 end-4 flex items-center justify-between text-white text-xs">
                    <span className="font-heading font-medium">{t('Riyadh Heights Site Inspection', 'فحص موقع مرتفعات الرياض')}</span>
                    <span className="text-emerald-300 uppercase tracking-wider font-bold">{t('100% Compliant', 'مطابق 100%')}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-4 bg-sky-50 border border-sky-200/70 rounded-xl">
                    <div className="text-2xl font-bold font-heading text-brand-blue tabular-nums">100%</div>
                    <div className="text-[10px] text-slate-600 uppercase tracking-wider mt-0.5">{t('Saudi Council Reg', 'اعتماد هيئة المهندسين')}</div>
                  </div>
                  <div className="p-4 bg-emerald-50 border border-emerald-200/70 rounded-xl">
                    <div className="text-2xl font-bold font-heading text-brand-green">{t('Zero', 'صفر')}</div>
                    <div className="text-[10px] text-slate-600 uppercase tracking-wider mt-0.5">{t('LTI (Lost Time Injury)', 'إصابات مضيعة للوقت')}</div>
                  </div>
                </div>

                <p className="text-center text-xs text-slate-500 font-heading italic">
                  {t(
                    '"Our engineering and field QA/QC teams follow strict structural guidelines."',
                    '"تلتزم فرقنا الهندسية وفرق ضبط الجودة بأعلى المعايير الإنشائية المعتمدة."'
                  )}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-20 bg-brand-surface border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-green text-xs font-bold uppercase tracking-widest font-heading block mb-2">
              {t('Client Feedback', 'آراء شركائنا')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-blue font-heading uppercase">
              {t('WHAT OUR SAUDI PARTNERS SAY', 'ماذا يقول شركاؤنا في المملكة')}
            </h2>
            <div className="h-1 w-16 bg-brand-green mx-auto mt-3 rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="bg-white border border-slate-200 p-6 rounded-xl relative shadow-sm hover:border-brand-green/40 transition-colors">
              <span className="text-4xl text-brand-green/25 font-serif absolute top-4 start-4">“</span>
              <div className="pt-6 text-xs text-slate-600 leading-relaxed relative z-10 italic">
                {t(
                  '"Dawood Hilal Contracting mobilized and completed our warehouse raft foundations ahead of schedule. Their attention to compaction density values exceeded our technical expectations."',
                  '"أنجزت مؤسسة داود هلال أساسات المستودع قبل الموعد المحدد، وتجاوزت دقة اختبارات الدمك وكثافة التربة توقعاتنا الفنية."'
                )}
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-brand-blue uppercase font-heading">{t('Eng. Saeed Al-Ghamdi', 'م. سعيد الغامدي')}</div>
                  <div className="text-[10px] text-slate-500 uppercase">{t('Jubail Petrochemical Logistics', 'لوجستيات البتروكيماويات بالجبيل')}</div>
                </div>
                <div className="text-brand-green text-xs font-bold font-mono shrink-0">★★★★★</div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-xl relative shadow-sm hover:border-brand-green/40 transition-colors">
              <span className="text-4xl text-brand-green/25 font-serif absolute top-4 start-4">“</span>
              <div className="pt-6 text-xs text-slate-600 leading-relaxed relative z-10 italic">
                {t(
                  '"For high-volume concrete pouring during hot summer nights, their team applied thermal control systems flawlessly. We highly recommend them for major civil frame projects."',
                  '"خلال أعمال صب الخرسانة الضخمة في ليالي الصيف الحارة، طبّق فريقهم أنظمة التحكم الحراري بإتقان تام. نوصي بهم للمشاريع الإنشائية الكبرى."'
                )}
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-brand-blue uppercase font-heading">{t('QA/QC Auditor', 'مدقق الجودة')}</div>
                  <div className="text-[10px] text-slate-500">{t('Riyadh Heights Building Commission', 'لجنة مباني مرتفعات الرياض')}</div>
                </div>
                <div className="text-brand-green text-xs font-bold font-mono shrink-0">★★★★★</div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-xl relative shadow-sm hover:border-brand-green/40 transition-colors">
              <span className="text-4xl text-brand-green/25 font-serif absolute top-4 start-4">“</span>
              <div className="pt-6 text-xs text-slate-600 leading-relaxed relative z-10 italic">
                {t(
                  '"Their on-site safety coordinators are thorough. Achieving 0 LTI on a complex urban utility project with Dawood Hilal in Al-Qassim is a major milestone for our team."',
                  '"منسقو السلامة لديهم على درجة عالية من الاحترافية. تحقيق صفر إصابات في مشروع المرافق الحضرية بالقصيم إنجاز نفخر به."'
                )}
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-brand-blue uppercase font-heading">{t('Municipality Inspector', 'مراقب البلدية')}</div>
                  <div className="text-[10px] text-slate-500">{t('MOMRA Infrastructure Unit', 'وحدة البنية التحتية بالبلدية')}</div>
                </div>
                <div className="text-brand-green text-xs font-bold font-mono shrink-0">★★★★★</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Bottom CTA Banner */}
      <section className="bg-gradient-to-r from-brand-blue via-brand-blue-mid to-brand-green py-20 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="text-emerald-200 text-xs font-bold uppercase tracking-widest font-heading block">
            {t('Saudi National Growth Partner', 'شريك النمو الوطني السعودي')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading uppercase leading-tight text-white">
            {t('READY TO MOBILIZE ON YOUR NEXT CONTRACTING TENDER?', 'هل أنت جاهز لبدء تنفيذ مشروعك القادم؟')}
          </h2>
          <p className="text-blue-50/90 text-sm max-w-2xl mx-auto leading-relaxed">
            {t(
              'Reach out to our engineering offices in Riyadh or Jeddah. Send us your project blueprints to receive a thorough material list and competitive timeline proposal.',
              'تواصل مع مكاتبنا الهندسية في الرياض أو جدة وأرسل مخططات مشروعك للحصول على دراسة كميات وعرض سعر تنافسي وجدول زمني دقيق.'
            )}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onNavigate('#/contact')}
              className="w-full sm:w-auto bg-white hover:bg-emerald-50 text-brand-blue font-bold text-sm uppercase px-8 py-3.5 rounded-lg transition shadow-lg cursor-pointer font-heading"
            >
              {t('Contact our Engineering Office', 'تواصل مع المكتب الهندسي')}
            </button>

            <a
              href="tel:+966506488307"
              className="w-full sm:w-auto border border-white/50 hover:border-white hover:bg-white/15 text-white text-sm font-bold uppercase px-8 py-3.5 rounded-lg transition flex items-center justify-center gap-2"
              dir="ltr"
            >
              <Phone className="w-4 h-4" />
              <span>+966 50 648 8307</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
