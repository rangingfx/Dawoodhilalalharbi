/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { COMPANY_PROFILE } from '../data';
import { COMPANY_PROFILE_AR } from '../dataAr';
import { useLanguage } from '../context/LanguageContext';
import Breadcrumbs from '../components/Breadcrumbs';
import { Award, Target, Eye, Shield, CheckCircle } from 'lucide-react';

interface AboutViewProps {
  onNavigate: (hash: string) => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  const { lang, t } = useLanguage();

  const coreValues = [
    {
      title: t("Absolute Safety Commitment (HSE)", "الالتزام الكامل بالسلامة المهنية (HSE)"),
      desc: t(
        "Zero-compromise on occupational health. We train our workers to operate under high global safety standards, maintaining an active ISO 45001 rating.",
        "لا تهاون في صحة وسلامة العاملين. ندرب فرقنا وفق أعلى المعايير العالمية مع الالتزام بنظام ISO 45001 المعتمد."
      ),
      icon: Shield
    },
    {
      title: t("Compaction and Pouring Quality (QA/QC)", "جودة الدمك والصب الخرساني (QA/QC)"),
      desc: t(
        "Our independent on-site laboratories test concrete compressive strength and earthwork compaction values daily to meet municipal regulations.",
        "تقوم مختبراتنا الموقعية المستقلة باختبار مقاومة الخرسانة وكثافة دمك التربة يومياً لضمان مطابقة الاشتراطات البلدية."
      ),
      icon: Award
    },
    {
      title: t("Vision 2030 Strategic Alignment", "التوافق الاستراتيجي مع رؤية 2030"),
      desc: t(
        "We actively invest in national localization goals and local content, and offer clear career paths for local Saudi national professionals.",
        "نستثمر بفاعلية في أهداف التوطين والمحتوى المحلي ونوفر مسارات مهنية واضحة للكوادر الوطنية السعودية."
      ),
      icon: Target
    }
  ];

  const milestones = [
    {
      year: "2011",
      title: t("Corporate Mobilization", "تأسيس المؤسسة والانطلاق"),
      desc: t(
        "First established in Riyadh as a local general utility contracting office, mobilizing 3 basic civil excavating crews.",
        "تأسست في الرياض كمؤسسة مقاولات مرافق عامة مع ثلاث فرق حفر وأعمال مدنية أساسية."
      )
    },
    {
      year: "2015",
      title: t("MOMRA First Grade Accreditation", "اعتماد الدرجة الأولى من وزارة البلديات"),
      desc: t(
        "Expanded our operational capital to bid on municipal earthworks, civil utility lines, and heavy highway widening projects.",
        "توسيع رأس المال التشغيلي للمشاركة في مناقصات الأعمال الترابية والمرافق ومشاريع توسعة الطرق."
      )
    },
    {
      year: "2019",
      title: t("Western Province Mobilization", "التوسع في المنطقة الغربية"),
      desc: t(
        "Opened our fully operational office in Jeddah and doubled our transport fleet size to address growing hospitality construction requirements.",
        "افتتاح فرعنا التشغيلي في جدة ومضاعفة أسطول النقل لمواكبة النمو المتسارع في مشاريع الغربية."
      )
    },
    {
      year: "2022",
      title: t("Giga-Project Integrator Status", "المشاركة في المشاريع الوطنية الكبرى"),
      desc: t(
        "Successfully deployed over 80 heavy machinery units to support major vertical foundation excavations within the NEOM sector.",
        "حشد أكثر من 80 معدة ثقيلة لدعم أعمال الحفر والأساسات الكبرى ضمن قطاع نيوم."
      )
    },
    {
      year: "2025",
      title: t("ISO Multi-Certification Upgrade", "ترقية شهادات الجودة والسلامة العالمية"),
      desc: t(
        "Successfully achieved audited certifications for ISO 9001:2015, ISO 45001:2018, and ISO 14001:2015.",
        "الحصول على الاعتمادات المدققة لشهادات ISO 9001:2015 وISO 45001:2018 وISO 14001:2015."
      )
    }
  ];

  const certs = lang === 'ar' ? COMPANY_PROFILE_AR.certifications : COMPANY_PROFILE.certifications;

  return (
    <div className="bg-white min-h-screen text-brand-blue">

      <div className="bg-brand-blue pt-16 pb-12 relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=1200&auto=format&fit=crop"
            alt={t("Saudi civil construction frame", "إنشاءات مدنية في السعودية")}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/95 via-brand-blue-mid/90 to-brand-green-dark/80"></div>
        </div>
        <div className="relative z-10 space-y-3 px-4">
          <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest font-heading block">
            {t('The Dawood Hilal Heritage', 'مسيرة داود هلال الحربي')}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {t('ABOUT OUR CONTRACTING ESTABLISHMENT', 'عن مؤسسة المقاولات العامة')}
          </h1>
          <p className="text-xs text-blue-100/90 max-w-xl mx-auto uppercase tracking-wide">
            {t("Partner to KSA's Civil & Infrastructure Expansion", 'شريك في نهضة الأعمال المدنية والبنية التحتية بالمملكة')}
          </p>
        </div>
      </div>

      <Breadcrumbs paths={[{ label: t("About Us Details", "من نحن") }]} />

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-5 bg-brand-blue text-white rounded-2xl overflow-hidden shadow-xl relative">
              <div className="p-8 space-y-6">
                <span className="text-emerald-300 text-xs font-semibold tracking-widest uppercase block font-heading">
                  {t('Leadership Address', 'كلمة الإدارة')}
                </span>

                <h3 className="text-xl font-bold font-heading uppercase leading-snug text-white">
                  {t(
                    '"WE ARE PROUDLY CASTING THE SOLID FOUNDATION OF SAUDI\'S BRIGHT FUTURE"',
                    '"نفخر بتأسيس الركائز المتينة لمستقبل المملكة العربية السعودية المشرق"'
                  )}
                </h3>

                <div className="h-0.5 bg-emerald-400 w-12 rounded"></div>

                <div className="text-xs text-blue-50/90 leading-relaxed space-y-4 italic font-light">
                  <p>
                    {t(
                      '"For nearly 15 years, our general contracting division has been dedicated to delivering high quality construction services across Saudi Arabia. Building structures in Saudi\'s diverse climates requires absolute precision, professional engineering coordination, and high respect for national safety rules."',
                      '"على مدار قرابة 15 عاماً، التزمت مؤسستنا بتقديم خدمات مقاولات عالية الجودة في مختلف مناطق المملكة. يتطلب البناء في مناخ المملكة المتنوع دقة هندسية عالية، وتنسيقاً احترافياً، واحتراماً كاملاً لأنظمة السلامة الوطنية."'
                    )}
                  </p>
                  <p>
                    {t(
                      '"As we support the Kingdom\'s Vision 2030, we continue to modernize our mechanical fleet, build local engineering skills, and invest. Our Grade 1 classification is more than just a certificate; it represents our commitment to absolute project quality."',
                      '"في إطار دعمنا لرؤية المملكة 2030، نواصل تحديث أسطولنا وتطوير الكفاءات الهندسية المحلية. تصنيفنا من الدرجة الأولى هو التزام عملي بأعلى معايير الجودة في كل مشروع."'
                    )}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/15 flex justify-between items-center text-xs gap-2">
                  <div>
                    <div className="font-bold text-white font-heading">{t('Eng. Dawood Hilal Al-Harbi', 'م. داود هلال الحربي')}</div>
                    <div className="text-emerald-300 text-[10px] uppercase font-medium">{t('Founder & General Manager', 'المؤسس والمدير العام')}</div>
                  </div>
                  <div className="text-sky-200 text-[10px] uppercase font-mono tabular-nums shrink-0">
                    {t('KSA Reg: 21303', 'سجل: 21303')}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <h2 className="text-xs text-brand-green font-bold uppercase tracking-widest font-heading">
                  {t('Our Purpose', 'هدفنا')}
                </h2>
                <h3 className="text-2xl font-bold text-brand-blue font-heading uppercase">
                  {t('DELIVERING PRECISION FROM THE GROUND UP', 'الدقة الهندسية من الأساس حتى التسليم')}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t(
                    'To serve the growing commercial and infrastructure demands of Saudi Arabia by providing stable contracting operations, high technical capabilities, and an accident-free work culture.',
                    'تلبية الطلب المتنامي في القطاعات التجارية والبنية التحتية بالمملكة عبر عمليات مقاولات مستقرة وقدرات فنية متقدمة وثقافة عمل خالية من الحوادث.'
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">

                <div className="p-5 border border-slate-200 rounded-xl bg-brand-surface hover:border-brand-green/40 transition">
                  <div className="w-10 h-10 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-center text-brand-green mb-4">
                    <Target className="w-5 h-5" />
                  </div>
                  <h4 className="text-brand-blue font-bold text-sm uppercase tracking-wide">
                    {t('Our Corporate Mission', 'رسالتنا')}
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {t(
                      'Execute complicated infrastructure projects safely, keeping timelines exact and helping client networks expand smoothly.',
                      'تنفيذ مشاريع البنية التحتية المعقدة بأمان تام والتزام دقيق بالجداول الزمنية لدعم توسع عملائنا.'
                    )}
                  </p>
                </div>

                <div className="p-5 border border-slate-200 rounded-xl bg-brand-surface hover:border-brand-blue-light/40 transition">
                  <div className="w-10 h-10 bg-sky-50 border border-sky-200 rounded-lg flex items-center justify-center text-brand-blue-light mb-4">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h4 className="text-brand-blue font-bold text-sm uppercase tracking-wide">
                    {t('Our Long-Term Vision', 'رؤيتنا')}
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {t(
                      'To be the top-ranked civil partner in construction, recognized for our support of localized engineering development.',
                      'أن نكون الشريك المدني الأول في قطاع المقاولات، والمعروف بدعمه للتطوير الهندسي والمحتوى المحلي.'
                    )}
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-surface border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-brand-green text-xs font-bold uppercase tracking-widest font-heading mb-1 block">
              {t('Ethical Standards', 'قيمنا المهنية')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-blue font-heading uppercase">
              {t('OUR CORE CORPORATE VALUES', 'قيمنا المؤسسية الأساسية')}
            </h2>
            <div className="h-1 w-12 bg-brand-green mx-auto mt-3 rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, idx) => {
              const ValueIcon = value.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-brand-green/40 transition-all duration-300"
                >
                  <div className="p-3 bg-emerald-50 text-brand-green rounded-lg border border-emerald-100 inline-block mb-4">
                    <ValueIcon className="w-5 h-5" />
                  </div>
                  <h4 className="text-brand-blue text-base font-bold uppercase tracking-wide mb-2 font-heading">
                    {value.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-green text-xs font-bold uppercase tracking-widest font-heading mb-1 block">
              {t('15-Year Journey', 'رحلة 15 عاماً')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-blue font-heading uppercase">
              {t('OUR KEY GROWTH MILESTONES', 'أبرز محطات النمو والإنجاز')}
            </h2>
            <div className="h-1 w-12 bg-brand-green mx-auto mt-3 rounded"></div>
            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              {t(
                "Consistently expanding our capabilities to support Saudi Arabia's modern development goals.",
                'توسيع قدراتنا باستمرار لدعم مستهدفات التنمية الحديثة في المملكة.'
              )}
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative border-s-2 border-slate-200 ps-8 md:ps-12 space-y-10">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative group">
                <div className="absolute -start-[50px] md:-start-[72px] top-0 w-9 md:w-12 h-9 md:h-12 bg-brand-blue border-2 border-brand-green rounded-full flex items-center justify-center text-white text-xs font-black font-heading shadow-md group-hover:bg-brand-green transition-colors tabular-nums">
                  {milestone.year}
                </div>

                <div className="bg-brand-surface border border-slate-200 rounded-xl p-5 md:p-6 group-hover:border-brand-green/40 transition-all">
                  <h4 className="text-brand-blue text-md font-bold uppercase tracking-wide font-heading">
                    {milestone.title}
                  </h4>
                  <p className="text-[10px] text-brand-green font-semibold uppercase tracking-widest mt-0.5">
                    {t('Official Milestone Achieved', 'محطة إنجاز رسمية')}
                  </p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {milestone.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="py-16 bg-brand-surface border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-xs text-brand-green font-bold uppercase tracking-widest font-heading block mb-1">
              {t('Safety & Regulatory', 'السلامة والاعتمادات')}
            </h3>
            <h2 className="text-2xl font-bold text-brand-blue font-heading uppercase">
              {t('APPROVED ACCREDITATIONS', 'الشهادات والاعتمادات الرسمية')}
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {certs.map((cert, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:border-brand-green/40 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-emerald-50 text-brand-green rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-200">
                  <CheckCircle className="w-5 h-5 shrink-0" />
                </div>
                <div className="text-brand-blue text-sm font-bold font-heading uppercase leading-none">{cert.title}</div>
                <div className="text-[10px] text-slate-600 mt-1.5 uppercase tracking-wide leading-tight">{cert.subtitle}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="bg-gradient-to-r from-brand-blue via-brand-blue-mid to-brand-green py-16 text-white text-center relative overflow-hidden">
        <div className="relative z-10 space-y-4 max-w-3xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold font-heading uppercase">
            {t('COORDINATE WITH OUR TECHNICAL GROUP ON YOUR ESTIMATIONS', 'نسّق مع فريقنا الهندسي لدراسة مشروعك')}
          </h2>
          <p className="text-blue-50/90 text-xs max-w-xl mx-auto leading-relaxed">
            {t(
              'Our estimation engineers provide structured value assessments to help you optimize construction pricing while meeting KSA building standards.',
              'يقدم مهندسو التسعير لدينا تقييمات فنية منظمة لمساعدتك في تحسين تكلفة المشروع مع مطابقة كود البناء السعودي.'
            )}
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('#/contact')}
              className="bg-white hover:bg-emerald-50 text-brand-blue font-bold text-xs uppercase px-7 py-3 rounded-lg transition-all shadow font-heading cursor-pointer"
            >
              {t('Get in Touch Today', 'تواصل معنا اليوم')}
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
