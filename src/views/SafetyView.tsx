/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useLanguage } from '../context/LanguageContext';
import Breadcrumbs from '../components/Breadcrumbs';
import { ShieldCheck, Flame, Shield, Activity, FileText } from 'lucide-react';

export default function SafetyView() {
  const { t } = useLanguage();

  const safetyPillars = [
    {
      title: t("Daily Toolbox Safety Briefings", "اجتماعات السلامة اليومية (Toolbox Talks)"),
      desc: t(
        "Every day at the site starts with a dynamic safety session matching the day's challenges. We discuss deep excavation shoring layouts, safety around big cranes, and hot-weather concrete pouring.",
        "يبدأ كل يوم عمل بجلسة سلامة مخصصة لمهام اليوم، تتناول تدعيم الحفريات العميقة وسلامة الرافعات وإرشادات صب الخرسانة في الأجواء الحارة."
      ),
      icon: Activity
    },
    {
      title: t("Strict Permit-to-Work (PTW) System", "نظام تصاريح العمل الصارم (PTW)"),
      desc: t(
        "High-risk structural activities like crane lifting, confined spaces, electrical cabling, and deep sand trenching require written approvals from our HSE leads.",
        "تتطلب الأعمال عالية الخطورة كعمليات الرفع والأماكن المحصورة والحفريات العميقة موافقات خطية مسبقة من مسؤولي السلامة."
      ),
      icon: ShieldCheck
    },
    {
      title: t("Environmental Care", "حماية البيئة والاستدامة"),
      desc: t(
        "Our ISO 14001:2015 processes ensure appropriate handling of chemical assets, proper concrete washing, and minimal dust disturbance near residential grids.",
        "تضمن إجراءاتنا المعتمدة وفق ISO 14001:2015 إدارة سليمة للمواد والمخلفات وتقليل الغبار قرب الأحياء السكنية."
      ),
      icon: Flame
    }
  ];

  const gearChecklist = [
    {
      item: t("ANSI Z89.1 Hard Hats", "خوذات السلامة المعتمدة"),
      description: t(
        "Color-coded with reflective bands for distinct visible hierarchy on and off the site.",
        "مصنفة بالألوان ومزودة بأشرطة عاكسة لتمييز فرق العمل بوضوح داخل الموقع."
      )
    },
    {
      item: t("High-visibility vests", "سترات عاكسة عالية الوضوح"),
      description: t(
        "Class 2 reflective vests required for clear safety and identification in active machinery grids.",
        "سترات عاكسة إلزامية لضمان الرؤية الواضحة والسلامة في مناطق حركة المعدات."
      )
    },
    {
      item: t("Steel-toe footwear", "أحذية السلامة المقواة"),
      description: t(
        "Full steel-toe leather boots offering foot safety from standard physical hazards.",
        "أحذية جلدية بمقدمة فولاذية لحماية القدمين من المخاطر الميدانية."
      )
    },
    {
      item: t("Safety eyewear & ear plugs", "نظارات وواقيات السمع"),
      description: t(
        "Protective equipment for high-noise and metal-cutting site operations.",
        "معدات حماية إلزامية خلال أعمال القطع ومناطق الضوضاء العالية."
      )
    }
  ];

  return (
    <div className="bg-white min-h-screen text-brand-blue font-sans">

      <div className="bg-brand-blue pt-16 pb-12 relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop"
            alt={t("Safety inspection of heavy equipment operator", "فحص السلامة المهنية في الموقع")}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/95 via-brand-blue-mid/90 to-brand-green-dark/80"></div>
        </div>
        <div className="relative z-10 space-y-3 px-4">
          <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest font-heading block">
            {t('Zero-Accident Philosophy', 'فلسفة صفر حوادث')}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {t('SAFETY & QUALITY STANDARDS', 'معايير السلامة والجودة')}
          </h1>
          <p className="text-xs text-blue-100/90 max-w-xl mx-auto uppercase tracking-wide">
            {t('Our ISO-Certified Management Framework for Saudi Operations', 'إطار إدارة معتمد بشهادات ISO لجميع عملياتنا في المملكة')}
          </p>
        </div>
      </div>

      <Breadcrumbs paths={[{ label: t("Safety & Quality", "السلامة والجودة") }]} />

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-5 bg-brand-blue text-white p-6 md:p-8 rounded-2xl relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 end-0 w-32 h-32 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none"></div>

              <div className="text-center space-y-4 relative z-10">
                <span className="text-emerald-300 text-xs font-semibold uppercase tracking-widest font-heading block">
                  {t('Safety Pedigree Score', 'مؤشر أداء السلامة')}
                </span>
                <div className="text-5xl md:text-6xl font-black font-heading tracking-tight text-white tabular-nums">
                  4.2M+
                </div>
                <div className="text-xs text-emerald-300 font-bold uppercase tracking-widest font-heading mb-4">
                  {t('SAFE MAN-HOURS COMPLETED', 'ساعة عمل آمنة منجزة')}
                </div>
                <div className="h-0.5 bg-white/15 w-16 mx-auto"></div>
                <div className="text-xl font-bold font-heading text-white">
                  {t('ZERO LOST-TIME INJURIES (LTI) HISTORY', 'سجل خالٍ من الإصابات المضيعة للوقت')}
                </div>
                <p className="text-blue-100/85 text-xs leading-relaxed">
                  {t(
                    'Our system focuses on proactive risk searches to address hazard signs before they can turn into accidents.',
                    'يركز نظامنا على الرصد الاستباقي للمخاطر ومعالجتها قبل تحولها إلى حوادث.'
                  )}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-6 text-center text-xs relative z-10">
                <div className="bg-white/10 p-3 rounded-lg border border-white/15">
                  <div className="text-emerald-300 font-extrabold text-lg leading-none tabular-nums">0.00</div>
                  <div className="text-[9px] text-blue-100 uppercase font-medium mt-1">{t('Incident Rate', 'معدل الحوادث')}</div>
                </div>
                <div className="bg-white/10 p-3 rounded-lg border border-white/15">
                  <div className="text-emerald-300 font-extrabold text-lg leading-none tabular-nums">100%</div>
                  <div className="text-[9px] text-blue-100 uppercase font-medium mt-1">{t('HSE Inducted', 'تأهيل السلامة')}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-brand-green text-xs font-bold uppercase tracking-widest font-heading block">
                {t('Occupational Safety Guidelines', 'إرشادات السلامة المهنية')}
              </span>
              <h2 className="text-3xl font-extrabold text-brand-blue font-heading uppercase leading-tight">
                {t('OUR ACTIVE HEALTH, SAFETY, AND ENVIRONMENTAL PILLARS', 'ركائز الصحة والسلامة والبيئة لدينا')}
              </h2>
              <div className="h-1 w-12 bg-brand-green rounded"></div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {t(
                  'At Dawood Hilal General Contracting, safety is a key priority. We understand that general construction, deep trenching, and vertical structural framing carry inherent risks, which we manage closely.',
                  'تُعد السلامة أولوية قصوى في مؤسسة داود هلال الحربي، وندير جميع مخاطر الحفر والرفع والإنشاءات بدقة واحترافية.'
                )}
              </p>

              <div className="space-y-4 pt-2">
                {safetyPillars.map((pillar, index) => {
                  const PillarIcon = pillar.icon;
                  return (
                    <div key={index} className="flex gap-4 p-4 border border-slate-200 bg-brand-surface rounded-xl hover:border-brand-green/40 transition-all">
                      <div className="p-2.5 bg-white border border-emerald-200 text-brand-green rounded-lg shrink-0 self-start shadow-sm">
                        <PillarIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-brand-blue font-bold text-xs uppercase tracking-wide font-heading">{pillar.title}</h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{pillar.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-surface border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-brand-green text-xs font-bold uppercase tracking-widest font-heading mb-1 block">
              {t('Site Rules', 'ضوابط الموقع')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-blue font-heading uppercase">
              {t('MANDATORY PHYSICAL GEAR PROTOCOLS', 'معدات الحماية الشخصية الإلزامية')}
            </h2>
            <div className="h-1 w-12 bg-brand-green mx-auto mt-3 rounded"></div>
            <p className="text-xs text-slate-600 mt-2">
              {t(
                'Any operative or third-party inspector stepping onto a Dawood Hilal project site must wear complete protective gear.',
                'يلتزم كل موظف أو مفتش أو زائر داخل مواقع المؤسسة بارتداء معدات الوقاية الشخصية كاملة.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {gearChecklist.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm text-center space-y-3 hover:border-brand-green/40 transition-all"
              >
                <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 text-brand-green rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-5 h-5" />
                </div>
                <h4 className="text-brand-blue font-bold text-xs uppercase tracking-wide font-heading">
                  {item.item}
                </h4>
                <p className="text-xs text-slate-600 leading-normal">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="bg-gradient-to-r from-brand-blue via-brand-blue-mid to-brand-green py-14 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-4 relative z-10">
          <h3 className="text-xs text-emerald-200 font-bold uppercase tracking-widest font-heading">
            {t('Audit Documentation', 'وثائق التدقيق والاعتماد')}
          </h3>
          <h2 className="text-xl md:text-2xl font-bold font-heading uppercase text-white">
            {t('REQUEST ACCOMPANYING HSE ACCREDITATION FILES', 'اطلب دليل السلامة وملفات الاعتماد')}
          </h2>
          <p className="text-blue-50/90 text-xs max-w-xl mx-auto leading-relaxed">
            {t(
              'We provide prospective commercial clients, municipality evaluators, and corporate developers our detailed safety manual and history documents.',
              'نزود العملاء والجهات الرقابية بدليل السلامة المفصل وسجل الأداء المعتمد لدينا.'
            )}
          </p>
          <div className="pt-2">
            <button
              onClick={() =>
                alert(
                  t(
                    "Corporate HSE Booklet request submitted! Our safety director will process your request shortly.",
                    "تم إرسال طلب دليل السلامة المهنية بنجاح! سيتواصل معك مسؤول السلامة قريباً."
                  )
                )
              }
              className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-brand-blue font-bold text-xs uppercase px-6 py-3 rounded-lg transition-all font-heading cursor-pointer shadow-lg"
            >
              <FileText className="w-4 h-4 shrink-0 text-brand-green" />
              <span>{t('Get Safety Booklet', 'طلب دليل السلامة')}</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
