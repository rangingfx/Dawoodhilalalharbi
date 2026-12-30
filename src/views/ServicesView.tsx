/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { SERVICES_DATA, PROJECTS_DATA } from '../data';
import { SERVICES_AR, PROJECTS_AR } from '../dataAr';
import { useLanguage } from '../context/LanguageContext';
import Breadcrumbs from '../components/Breadcrumbs';
import IconResolver from '../components/IconResolver';
import { CheckCircle, ChevronRight, FileText, Send } from 'lucide-react';

interface ServicesViewProps {
  currentUrl: string;
  onNavigate: (hash: string) => void;
}

export default function ServicesView({ currentUrl, onNavigate }: ServicesViewProps) {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const { lang, t } = useLanguage();

  useEffect(() => {
    const parseHashQuery = () => {
      const hash = window.location.hash;
      if (hash.includes('?')) {
        const queryStr = hash.split('?')[1];
        const params = new URLSearchParams(queryStr);
        const serviceId = params.get('id');
        if (serviceId && SERVICES_DATA.some(s => s.id === serviceId)) {
          setActiveServiceId(serviceId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }
      setActiveServiceId(null);
    };

    parseHashQuery();
    window.addEventListener('hashchange', parseHashQuery);
    return () => window.removeEventListener('hashchange', parseHashQuery);
  }, [currentUrl]);

  const selectService = (id: string) => {
    window.location.hash = `#/services?id=${id}`;
  };

  const handleBackToAll = () => {
    window.location.hash = '#/services';
  };

  const activeService = SERVICES_DATA.find(s => s.id === activeServiceId);
  const activeServiceAr = activeService ? SERVICES_AR[activeService.id] : undefined;

  const relatedProjects = activeService
    ? PROJECTS_DATA.filter(p => p.category === activeService.id.split('-')[0] || p.category.includes(activeService.id.split('-')[0]))
    : [];

  return (
    <div className="bg-white min-h-screen text-brand-blue font-sans">

      <div className="bg-brand-blue pt-16 pb-12 relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop"
            alt={t("Saudi industrial steel engineering", "الهندسة الصناعية والإنشائية")}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/95 via-brand-blue-mid/90 to-brand-green-dark/80"></div>
        </div>
        <div className="relative z-10 space-y-3 px-4">
          <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest font-heading block">
            {activeService ? t('Service Specialization', 'تخصص الخدمة') : t('Corporate Capacity', 'القدرات المؤسسية')}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {activeService
              ? (lang === 'ar' && activeServiceAr ? activeServiceAr.title : activeService.title)
              : t('OUR SPECIALIZED CONTRACTING SERVICES', 'خدمات المقاولات المتخصصة')}
          </h1>
          <p className="text-xs text-blue-100/90 max-w-xl mx-auto uppercase tracking-wide">
            {activeService
              ? (lang === 'ar' && activeServiceAr ? activeServiceAr.category : activeService.category)
              : t('10 Key Verticals with Certified Safety Formats', '10 مجالات تخصصية وفق أعلى معايير السلامة المعتمدة')}
          </p>
        </div>
      </div>

      <Breadcrumbs
        paths={
          activeService
            ? [
                { label: t("All Services", "جميع الخدمات"), hash: "#/services" },
                { label: lang === 'ar' && activeServiceAr ? activeServiceAr.title : activeService.title }
              ]
            : [{ label: t("Services Catalog", "دليل الخدمات") }]
        }
      />

      {activeService ? (
        <section className="py-12 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <button
              onClick={handleBackToAll}
              className="inline-flex items-center gap-2 text-xs font-bold text-brand-blue hover:text-brand-green border border-slate-200 hover:border-brand-green px-4 py-2 rounded-lg mb-8 uppercase transition cursor-pointer bg-brand-surface"
            >
              <span>{t('← Back to All 10 Services', '→ العودة إلى جميع الخدمات')}</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

              <div className="lg:col-span-8 space-y-10">

                <div className="h-72 md:h-96 rounded-2xl overflow-hidden relative shadow-lg border border-slate-200">
                  <img
                    src={activeService.image}
                    alt={lang === 'ar' && activeServiceAr ? activeServiceAr.title : activeService.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/50 to-transparent"></div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-brand-blue font-heading uppercase">
                    {t('Technical Scope & Capabilities', 'النطاق الفني والقدرات')}
                  </h3>
                  <div className="h-1 w-12 bg-brand-green rounded"></div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lang === 'ar' && activeServiceAr ? activeServiceAr.longDesc : activeService.longDesc}
                  </p>
                </div>

                <div className="bg-brand-surface border border-slate-200 rounded-xl p-6 md:p-8 space-y-4">
                  <h4 className="text-brand-blue font-bold text-base uppercase tracking-wide font-heading">
                    {t('Key Contracting Benefits', 'أبرز مزايا التنفيذ')}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(lang === 'ar' && activeServiceAr ? activeServiceAr.benefits : activeService.benefits).map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-700 leading-tight">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {(lang === 'ar' && activeServiceAr ? activeServiceAr.highlights : activeService.highlights).map((hil, hIdx) => (
                    <div key={hIdx} className="bg-sky-50 border border-sky-200/80 rounded-xl p-4 text-center">
                      <div className="text-[10px] text-brand-blue-light font-bold uppercase tracking-widest leading-none mb-2">
                        {t('Requirement Protocol', 'معيار التنفيذ')}
                      </div>
                      <p className="text-[11px] text-brand-blue leading-snug font-medium">{hil}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-6">
                  <h4 className="text-brand-blue font-bold text-base uppercase tracking-wide font-heading">
                    {t('Technical Execution Timeline', 'مراحل التنفيذ الفني')}
                  </h4>

                  <div className="border-s-2 border-slate-200 ps-6 space-y-6 relative">
                    {(lang === 'ar' && activeServiceAr ? activeServiceAr.process : activeService.process).map((step, sIdx) => (
                      <div key={sIdx} className="relative group">
                        <div className="absolute -start-[37px] top-0.5 w-6 h-6 bg-brand-blue text-white rounded-full flex items-center justify-center text-[10px] font-bold shadow tabular-nums">
                          0{sIdx + 1}
                        </div>
                        <div>
                          <span className="text-xs font-bold text-brand-blue block font-heading uppercase">{step.split(':')[0]}</span>
                          <span className="text-xs text-slate-600 block leading-relaxed mt-0.5">
                            {step.split(':')[1] || t('Preparatory technical coordination under approved municipal permits.', 'تنسيق فني تمهيدي وفق التصاريح البلدية المعتمدة.')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              <div className="lg:col-span-4 space-y-8">

                <div className="bg-brand-blue rounded-xl p-5 text-white shadow-lg">
                  <h4 className="text-emerald-300 text-xs font-bold uppercase tracking-widest font-heading mb-4">
                    {t('Other Specializations', 'خدمات وتخصصات أخرى')}
                  </h4>
                  <div className="space-y-2">
                    {SERVICES_DATA.map(s => {
                      const sAr = SERVICES_AR[s.id];
                      return (
                        <button
                          key={s.id}
                          onClick={() => selectService(s.id)}
                          className={`w-full text-start font-heading text-xs uppercase px-3.5 py-2.5 rounded-lg border transition-all flex justify-between items-center group cursor-pointer ${
                            s.id === activeServiceId
                              ? 'bg-brand-green text-white border-emerald-400 font-bold'
                              : 'bg-white/10 border-white/15 text-blue-50 hover:bg-white/20 hover:border-emerald-300/60'
                          }`}
                        >
                          <span className="truncate pe-2">{lang === 'ar' && sAr ? sAr.title : s.title}</span>
                          <ChevronRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 transition-transform" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-md relative overflow-hidden">
                  <div className="absolute top-0 start-0 w-full h-1.5 bg-brand-green"></div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-brand-blue">
                      <FileText className="w-5 h-5 text-brand-green" />
                      <h4 className="font-bold text-sm uppercase tracking-wide font-heading">
                        {t('Quote Bid Estimator', 'طلب عرض سعر')}
                      </h4>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      {lang === 'ar' && activeServiceAr
                        ? <>هل تحتاج تسعيراً متخصصاً لخدمة <strong className="text-brand-blue">{activeServiceAr.title}</strong>؟ أدخل تفاصيلك الأولية وسيرد عليك قسم التسعير خلال 24 ساعة.</>
                        : <>Need specialized pricing for <strong className="text-brand-blue">{activeService.title}</strong>? Input your basic parameters for a response from our estimating office within 24 hours.</>}
                    </p>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        alert(
                          t(
                            "Inquiry submitted successfully! Our estimating division will mobilize layout files shortly.",
                            "تم إرسال طلب التسعير بنجاح! سيتواصل معك قسم التسعير قريباً."
                          )
                        );
                      }}
                      className="space-y-3 pt-2 text-xs"
                    >
                      <div>
                        <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">
                          {t('Company Entity *', 'اسم الشركة / الجهة *')}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={t('e.g. Aramco Subcontractor, Real Estate Group', 'مثال: شركة تطوير عقاري')}
                          className="w-full bg-brand-surface border border-slate-200 text-brand-blue rounded-lg p-2.5 outline-none focus:border-brand-green"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">
                          {t('Estimated Tender Volume *', 'حجم المشروع التقديري *')}
                        </label>
                        <select required className="w-full bg-brand-surface border border-slate-200 text-brand-blue rounded-lg p-2.5 outline-none focus:border-brand-green">
                          <option>{t('Below SAR 500,000', 'أقل من 500,000 ريال')}</option>
                          <option>{t('SAR 500,000 - SAR 2,000,000', '500,000 - 2,000,000 ريال')}</option>
                          <option>{t('SAR 2,000,000 - SAR 10,000,000', '2,000,000 - 10,000,000 ريال')}</option>
                          <option>{t('Above SAR 10,000,000', 'أكثر من 10,000,000 ريال')}</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">
                          {t('Tender Specifications & Notes', 'مواصفات المشروع والملاحظات')}
                        </label>
                        <textarea
                          rows={3}
                          placeholder={t(
                            'Please outline site location, aggregate base counts, or general structural pile depths...',
                            'اذكر موقع المشروع، حجم الأعمال، أو أي متطلبات فنية...'
                          )}
                          className="w-full bg-brand-surface border border-slate-200 text-brand-blue rounded-lg p-2.5 outline-none focus:border-brand-green resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-brand-green hover:bg-brand-green-dark text-white font-bold text-[11px] uppercase tracking-wider py-3.5 rounded-lg transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{t('Send RFP Quote', 'إرسال طلب العرض')}</span>
                      </button>
                    </form>
                  </div>
                </div>

                {relatedProjects.length > 0 && (
                  <div className="bg-brand-surface border border-slate-200 rounded-xl p-5 space-y-4">
                    <h5 className="text-brand-blue font-bold text-xs uppercase tracking-wide font-heading border-b border-slate-200 pb-2">
                      {t('Recent Related Projects', 'مشاريع ذات صلة')}
                    </h5>
                    <div className="space-y-3">
                      {relatedProjects.slice(0, 2).map(p => {
                        const pAr = PROJECTS_AR[p.id];
                        return (
                          <button
                            key={p.id}
                            onClick={() => onNavigate(`#/projects?id=${p.id}`)}
                            className="w-full text-start flex gap-3 items-center group cursor-pointer"
                          >
                            <img src={p.image} alt={lang === 'ar' && pAr ? pAr.title : p.title} className="w-12 h-12 object-cover rounded-lg shrink-0 border border-slate-200" />
                            <div>
                              <span className="text-[11px] text-brand-blue font-semibold group-hover:text-brand-green transition leading-tight line-clamp-1 uppercase font-heading">
                                {lang === 'ar' && pAr ? pAr.title : p.title}
                              </span>
                              <span className="text-[9px] text-slate-500 block">
                                {lang === 'ar' && pAr ? pAr.location : p.location}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

              </div>

            </div>

          </div>
        </section>
      ) : (
        <section className="py-20 bg-brand-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-brand-green text-xs font-bold uppercase tracking-widest font-heading mb-2 block">
                {t('Turnkey Logistics Catalog', 'دليل الحلول المتكاملة')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue font-heading uppercase">
                {t('EXPLORE OUR 10 CORE SPECIALIZED VERTICALS', 'استكشف خدماتنا الـ 10 المتخصصة')}
              </h2>
              <div className="h-1 w-16 bg-brand-green mx-auto mt-4 rounded"></div>
              <p className="text-sm text-slate-600 mt-4 leading-relaxed">
                {t(
                  'Every service listing below represents a core focus of Dawood Hilal General Contracting. Click any specialization card to load its detailed structural specs, process maps, and related projects.',
                  'يمثل كل تخصص أدناه أحد ركائز عمل مؤسسة داود هلال الحربي. اضغط على أي خدمة لعرض المواصفات الفنية ومراحل التنفيذ والمشاريع ذات الصلة.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES_DATA.map((service) => {
                const ar = SERVICES_AR[service.id];
                const title = lang === 'ar' && ar ? ar.title : service.title;
                const category = lang === 'ar' && ar ? ar.category : service.category;
                const shortDesc = lang === 'ar' && ar ? ar.shortDesc : service.shortDesc;

                return (
                  <div
                    key={service.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-brand-green/40 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="h-44 overflow-hidden relative">
                        <img
                          src={service.image}
                          alt={title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 via-brand-blue/20 to-transparent"></div>
                        <span className="absolute bottom-3 start-3 text-emerald-200 text-[9px] font-bold tracking-widest uppercase">
                          {category}
                        </span>
                      </div>

                      <div className="p-5 space-y-3">
                        <div className="flex items-center gap-2.5">
                          <div className="p-1.5 bg-emerald-50 border border-emerald-100 text-brand-green rounded-lg shrink-0">
                            <IconResolver name={service.iconName} className="w-4 h-4" />
                          </div>
                          <h3 className="text-brand-blue text-md font-bold uppercase font-heading group-hover:text-brand-green transition-colors">
                            {title}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                          {shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <button
                        onClick={() => selectService(service.id)}
                        className="inline-flex items-center gap-2 text-xs font-bold text-brand-green hover:text-brand-blue-light uppercase tracking-wide transition-colors cursor-pointer"
                      >
                        <span>{t('Load Full Details', 'عرض التفاصيل الكاملة')}</span>
                        <ChevronRight className="w-4 h-4 shrink-0 transition-all group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>
      )}

    </div>
  );
}
