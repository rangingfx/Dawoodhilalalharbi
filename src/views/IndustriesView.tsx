/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { INDUSTRIES_DATA } from '../data';
import { INDUSTRIES_AR } from '../dataAr';
import { useLanguage } from '../context/LanguageContext';
import Breadcrumbs from '../components/Breadcrumbs';
import IconResolver from '../components/IconResolver';
import { CheckCircle } from 'lucide-react';

interface IndustriesViewProps {
  onNavigate: (hash: string) => void;
}

export default function IndustriesView({ onNavigate }: IndustriesViewProps) {
  const { lang, t } = useLanguage();

  const clientsList = [
    { label: t("Saudi Aramco Contractors Network", "شبكة مقاولي أرامكو السعودية"), location: t("Dammam", "الدمام") },
    { label: t("Ministry of Municipal and Rural Affairs (MOMRA)", "وزارة البلديات والإسكان"), location: t("Riyadh", "الرياض") },
    { label: t("National Water Company (NWC) Approved Network", "الشبكة المعتمدة لشركة المياه الوطنية"), location: t("Western Province", "المنطقة الغربية") },
    { label: t("Royal Commission for Jubail & Yanbu builders", "الهيئة الملكية للجبيل وينبع"), location: t("Jubail", "الجبيل") },
    { label: t("Dar Al Arkan Real Estate Developers", "شركة دار الأركان للتطوير العقاري"), location: t("Riyadh", "الرياض") },
    { label: t("King Abdullah Port Logistics Partners", "شركاء ميناء الملك عبدالله اللوجستي"), location: t("Rabigh", "رابغ") }
  ];

  return (
    <div className="bg-white min-h-screen text-brand-blue font-sans">

      <div className="bg-brand-blue pt-16 pb-12 relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop"
            alt={t("Saudi industrial plant refinery system", "القطاعات الصناعية في المملكة")}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/95 via-brand-blue-mid/90 to-brand-green-dark/80"></div>
        </div>
        <div className="relative z-10 space-y-3 px-4">
          <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest font-heading block">
            {t('Saudi Market Segments', 'قطاعات السوق السعودي')}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {t('INDUSTRIES WE SERVICE', 'القطاعات التي نخدمها')}
          </h1>
          <p className="text-xs text-blue-100/90 max-w-xl mx-auto uppercase tracking-wide">
            {t('Casting structural longevity across public and private sectors', 'تنفيذ مشاريع مستدامة عبر القطاعين العام والخاص')}
          </p>
        </div>
      </div>

      <Breadcrumbs paths={[{ label: t("Sectors Served", "القطاعات المستهدفة") }]} />

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs text-brand-green font-bold uppercase tracking-widest font-heading mb-1 block">
              {t('Sectors of Operation', 'مجالات العمل')}
            </h2>
            <p className="text-3xl font-extrabold text-brand-blue font-heading uppercase">
              {t("SUPPORTING THE GULF'S MASSIVE INDUSTRIAL SCALE", 'دعم التوسع الصناعي والعمراني في المملكة')}
            </p>
            <div className="h-1 w-12 bg-brand-green mx-auto mt-4 rounded"></div>
            <p className="text-xs text-slate-600 mt-4 leading-relaxed">
              {t(
                'Our massive machinery asset pool and specialized crew training allow us to mobilize on projects within multiple distinct sectors simultaneously:',
                'يتيح لنا أسطولنا الضخم وفرقنا المدربة تنفيذ المشاريع في قطاعات متعددة في آنٍ واحد:'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {INDUSTRIES_DATA.map((industry, index) => {
              const ar = INDUSTRIES_AR[index];
              const title = lang === 'ar' && ar ? ar.title : industry.title;
              const description = lang === 'ar' && ar ? ar.description : industry.description;

              return (
                <div
                  key={index}
                  className="bg-brand-surface border border-slate-200 p-6 md:p-8 rounded-xl hover:shadow-lg transition-all duration-300 flex gap-4 md:gap-6 hover:border-brand-green/40"
                >
                  <div className="p-3.5 bg-white border border-emerald-200 text-brand-green rounded-lg self-start shrink-0 shadow-sm">
                    <IconResolver name={industry.iconName} className="w-6 h-6 shrink-0" />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-brand-blue text-lg font-bold uppercase tracking-wide font-heading">
                      {title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {description}
                    </p>

                    <div className="flex items-center gap-2 text-[10px] text-brand-blue-light font-bold uppercase tracking-wider">
                      <span>{t('Rigidity Standard Compliant', 'مطابق للمعايير الهندسية')}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t('HSE Vetted', 'معتمد للسلامة المهنية')}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <section className="py-16 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-5 space-y-6">
              <span className="text-brand-green text-xs font-bold uppercase tracking-widest font-heading block">
                {t('Approved Partner Channels', 'الجهات والشركاء المعتمدون')}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-blue font-heading uppercase leading-tight">
                {t('WHO WE FREQUENTLY CONTRACT WITH', 'جهات نتعاون معها بانتظام')}
              </h3>
              <div className="h-1 w-12 bg-brand-green rounded"></div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {t(
                  'Our credentials align with major government ministries, private development contractors, and key industrial city regulators. We prioritize strict respect for local standards and environmental guidelines.',
                  'تتوافق اعتماداتنا مع متطلبات الوزارات الحكومية وكبرى شركات التطوير والمدن الصناعية في المملكة.'
                )}
              </p>

              <button
                onClick={() => onNavigate('#/contact')}
                className="bg-brand-green hover:bg-brand-green-dark text-white font-bold text-xs uppercase px-6 py-3 rounded-lg transition-all shadow font-heading cursor-pointer"
              >
                {t('Inquire For General Tenders', 'استفسر عن المناقصات')}
              </button>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 p-6 md:p-8 rounded-2xl shadow-lg">
              <span className="text-brand-blue-light text-[10px] uppercase tracking-widest block mb-4 font-heading font-semibold">
                {t('Approved Client Contexts:', 'نطاقات العملاء المعتمدة:')}
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {clientsList.map((client, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-brand-surface border border-slate-200 rounded-lg hover:border-brand-green/40 transition-all duration-300 flex items-start gap-2.5"
                  >
                    <CheckCircle className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-brand-blue text-xs font-bold leading-tight font-heading uppercase">{client.label}</h4>
                      <span className="text-[10px] text-slate-500 block mt-0.5">{client.location}, {t('KSA', 'المملكة العربية السعودية')}</span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-center text-[10px] text-slate-500 mt-6 font-heading">
                {t(
                  'All brand references indicate our direct project compliance track records.',
                  'جميع الإشارات أعلاه تعكس خبرتنا المباشرة في تنفيذ المشاريع وفق اشتراطات هذه الجهات.'
                )}
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
