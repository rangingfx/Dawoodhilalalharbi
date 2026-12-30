/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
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
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'certificates'>(initialTab);
  const [copied, setCopied] = useState(false);

  const copyIBAN = () => {
    navigator.clipboard.writeText('SA2010000001400033795406');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const syncTabFromHash = () => {
      const hash = window.location.hash;
      if (hash === '#/terms') {
        setActiveTab('terms');
      } else if (hash === '#/certificates') {
        setActiveTab('certificates');
      } else if (hash === '#/privacy') {
        setActiveTab('privacy');
      }
    };
    syncTabFromHash();
    window.addEventListener('hashchange', syncTabFromHash);
    return () => window.removeEventListener('hashchange', syncTabFromHash);
  }, []);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  return (
    <div className="bg-white min-h-screen text-brand-blue font-sans">

      {/* Header Banner */}
      <div className="bg-brand-blue pt-16 pb-12 relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop"
            alt={t('Corporate contract signing', 'توقيع العقود المؤسسية')}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/95 via-brand-blue-mid/90 to-brand-green-dark/80"></div>
        </div>
        <div className="relative z-10 space-y-3 px-4">
          <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest font-heading block">
            {t('Legal & Compliance', 'الشؤون القانونية والامتثال')}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {activeTab === 'privacy'
              ? t('PRIVACY POLICY', 'سياسة الخصوصية')
              : activeTab === 'terms'
              ? t('TERMS & CONDITIONS OF USE', 'الشروط والأحكام العامة')
              : t('REGISTRY & CERTIFICATES', 'السجل التجاري والشهادات الرسمية')}
          </h1>
          <p className="text-xs text-blue-100/90 max-w-xl mx-auto uppercase tracking-wide">
            {t(
              'Conforming to National Data Governance standards of Saudi Arabia',
              'متوافقة مع معايير حوكمة البيانات الوطنية في المملكة العربية السعودية'
            )}
          </p>
        </div>
      </div>

      <Breadcrumbs
        paths={[{
          label: activeTab === 'privacy'
            ? t('Privacy Policy', 'سياسة الخصوصية')
            : activeTab === 'terms'
            ? t('Terms & Conditions', 'الشروط والأحكام')
            : t('Registry & Certificates', 'السجل والشهادات')
        }]}
      />

      <section className="py-16 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* Left Column: Navigation Toggles */}
            <div className="lg:col-span-3 space-y-3">
              <button
                onClick={() => { setActiveTab('privacy'); window.location.hash = '#/privacy'; }}
                className={`w-full text-start font-heading text-xs uppercase p-4 rounded-xl border transition-all flex items-center justify-between font-bold cursor-pointer ${
                  activeTab === 'privacy'
                    ? 'bg-brand-green text-white border-brand-green shadow-md'
                    : 'bg-white border-slate-200 text-brand-blue hover:border-brand-green/40'
                }`}
              >
                <span>{t('Privacy & Data Protection', 'الخصوصية وحماية البيانات')}</span>
                <CheckCircle className={`w-4 h-4 shrink-0 ${activeTab === 'privacy' ? 'text-white' : 'text-slate-400'}`} />
              </button>

              <button
                onClick={() => { setActiveTab('terms'); window.location.hash = '#/terms'; }}
                className={`w-full text-start font-heading text-xs uppercase p-4 rounded-xl border transition-all flex items-center justify-between font-bold cursor-pointer ${
                  activeTab === 'terms'
                    ? 'bg-brand-green text-white border-brand-green shadow-md'
                    : 'bg-white border-slate-200 text-brand-blue hover:border-brand-green/40'
                }`}
              >
                <span>{t('Terms of General Use', 'شروط الاستخدام العام')}</span>
                <CheckCircle className={`w-4 h-4 shrink-0 ${activeTab === 'terms' ? 'text-white' : 'text-slate-400'}`} />
              </button>

              <button
                onClick={() => { setActiveTab('certificates'); window.location.hash = '#/certificates'; }}
                className={`w-full text-start font-heading text-xs uppercase p-4 rounded-xl border transition-all flex items-center justify-between font-bold cursor-pointer ${
                  activeTab === 'certificates'
                    ? 'bg-brand-green text-white border-brand-green shadow-md'
                    : 'bg-white border-slate-200 text-brand-blue hover:border-brand-green/40'
                }`}
              >
                <span>{t('Registry & Certificates', 'السجل والشهادات')}</span>
                <CheckCircle className={`w-4 h-4 shrink-0 ${activeTab === 'certificates' ? 'text-white' : 'text-slate-400'}`} />
              </button>
            </div>

            {/* Right Column: Legal Content */}
            <div className="lg:col-span-9 bg-white border border-slate-200 p-6 md:p-10 rounded-2xl shadow-lg text-slate-600 space-y-6 text-xs leading-relaxed">

              {activeTab === 'privacy' && (
                <div className="space-y-6 animate-in fade-in duration-300">

                  <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
                    <ShieldAlert className="w-5 h-5 text-brand-green shrink-0" />
                    <h3 className="text-brand-blue text-base font-bold uppercase font-heading">
                      {t('KSA National Data Protection Conformity', 'الامتثال لأنظمة حماية البيانات الوطنية')}
                    </h3>
                  </div>

                  <p className="font-semibold text-brand-blue">
                    {t(
                      'Last Updated: May 22, 2026. Approved by Dawood Hilal Compliance Division.',
                      'آخر تحديث: 22 مايو 2026. معتمد من إدارة الامتثال في مؤسسة داود هلال.'
                    )}
                  </p>

                  <div className="space-y-3">
                    <h4 className="font-bold text-brand-blue uppercase font-heading text-sm">
                      {t('1. Data Minimization & Collection', '1. تقليل البيانات وجمعها')}
                    </h4>
                    <p>
                      {t(
                        'Dawood Hilal Contracting is dedicated to safeguarding private personal and entity data. We collect customer records (primarily through our Career Application form and Tenders Procurement submitter) for clear professional vetting, licensing validation, and estimation calculations.',
                        'تلتزم مؤسسة داود هلال للمقاولات بحماية البيانات الشخصية وبيانات الجهات. يتم جمع البيانات (بشكل أساسي عبر نماذج التوظيف وطلبات المناقصات) لأغراض الفحص المهني والتحقق من التراخيص وإعداد عروض الأسعار.'
                      )}
                    </p>
                    <p>
                      {t(
                        'The categories of data collected include: Full name, active corporate email coordinates, Saudi Council of Engineers (SCE) registry codes, and attached raw resume parameters.',
                        'تشمل فئات البيانات التي يتم جمعها: الاسم الكامل، البريد الإلكتروني الرسمي، رقم عضوية الهيئة السعودية للمهندسين (SCE)، ومحتوى السيرة الذاتية المرفقة.'
                      )}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-bold text-brand-blue uppercase font-heading text-sm">
                      {t('2. Use of Collected Material parameters', '2. استخدام البيانات المجموعة')}
                    </h4>
                    <p>{t('Collected records are processed exclusively for:', 'تُعالج السجلات المجموعة حصرياً للأغراض التالية:')}</p>
                    <ul className="list-disc ps-5 space-y-1.5">
                      <li>{t('Mobilizing and drafting pricing layouts for requested RFPs.', 'إعداد ومراجعة التسعيرات الفنية والمالية لطلبات عروض الأسعار.')}</li>
                      <li>{t('Reviewing credentials of safety personnel and site supervisors.', 'التحقق من مؤهلات مسؤولي السلامة والمشرفين الميدانيين.')}</li>
                      <li>{t('Ensuring compliance with Saudi localization quotas (Saudization).', 'ضمان الامتثال لنسب التوطين (السعودة) المعتمدة في المملكة.')}</li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-bold text-brand-blue uppercase font-heading text-sm">
                      {t('3. Local Secure Records Storage', '3. التخزين الآمن والمحلي للسجلات')}
                    </h4>
                    <p>
                      {t(
                        'Your parameters are stored inside secure database architectures inside the Kingdom of Saudi Arabia, conforming to standard cloud protection parameters. We do not sell or lease corporate information to third-party brokers.',
                        'تُحفظ بياناتكم ضمن أنظمة وقواعد بيانات آمنة داخل المملكة العربية السعودية بما يتوافق مع ضوابط الحماية السحابية، ولا نقوم ببيع أو تأجير أي بيانات لأطراف خارجية.'
                      )}
                    </p>
                  </div>

                </div>
              )}

              {activeTab === 'terms' && (
                <div className="space-y-6 animate-in fade-in duration-300">

                  <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
                    <FileText className="w-5 h-5 text-brand-green shrink-0" />
                    <h3 className="text-brand-blue text-base font-bold uppercase font-heading">
                      {t('Terms & Conditions of General Use', 'الشروط والأحكام العامة للاستخدام')}
                    </h3>
                  </div>

                  <p className="font-semibold text-brand-blue">
                    {t(
                      'Last Updated: May 22, 2026. Approved by Legal Counsel.',
                      'آخر تحديث: 22 مايو 2026. معتمد من المستشار القانوني.'
                    )}
                  </p>

                  <div className="space-y-3">
                    <h4 className="font-bold text-brand-blue uppercase font-heading text-sm">
                      {t('1. Intellectual Property & Domain limits', '1. الملكية الفكرية وحدود النطاق')}
                    </h4>
                    <p>
                      {t(
                        'All materials listed on ',
                        'جميع المواد المعروضة على موقع '
                      )}
                      <strong className="text-brand-blue font-semibold" dir="ltr">dawoodhilalalharbi.com</strong>
                      {t(
                        ' (including graphics, logos, text scope of works copy, and layout configurations) are protected by intellectual property protocols under the laws of the Kingdom of Saudi Arabia. Unauthorized duplication or utilization of these materials is strictly forbidden.',
                        ' (بما في ذلك الرسومات والشعارات ونصوص نطاق الأعمال والتصاميم) محمية بموجب أنظمة الملكية الفكرية في المملكة العربية السعودية، ويُحظر نسخها أو استخدامها دون تصريح مسبق.'
                      )}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-bold text-brand-blue uppercase font-heading text-sm">
                      {t('2. Bidding Estimates Disclaimer', '2. إخلاء المسؤولية عن التقديرات الأولية')}
                    </h4>
                    <p>
                      {t(
                        'Calculations, timeline estimations, and material scopes outputs provided by our digital search modals or RFP forms are preliminary guidelines for general planning. Final contracting pricing metrics require formal signed, stamped physical documents from our Riyadh estimation department.',
                        'تُعد التقديرات الزمنية ونطاقات الأعمال المقدمة عبر الموقع إرشادات أولية لأغراض التخطيط العام، بينما تتطلب الأسعار التعاقدية النهائية وثائق رسمية موقعة ومختومة من إدارة التسعير لدينا في الرياض.'
                      )}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-bold text-brand-blue uppercase font-heading text-sm">
                      {t('3. Regulatory Compliance & Jurisdiction', '3. الامتثال النظامي والاختصاص القضائي')}
                    </h4>
                    <p>
                      {t(
                        'These Terms conform to the laws & requirements of Saudi Arabia. Any legal disputes arising from portal utilization will be settled under the jurisdiction of the competent courts in Riyadh.',
                        'تخضع هذه الشروط لأنظمة ولوائح المملكة العربية السعودية، ويتم الفصل في أي نزاعات قانونية ناشئة عن استخدام البوابة أمام المحاكم المختصة في مدينة الرياض.'
                      )}
                    </p>
                  </div>

                </div>
              )}

              {activeTab === 'certificates' && (
                <div className="space-y-6 animate-in fade-in duration-300">

                  <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
                    <Award className="w-5 h-5 text-brand-green shrink-0" />
                    <h3 className="text-brand-blue text-base font-bold uppercase font-heading">
                      {t('Official Commercial Registry & Bank Credentials', 'بيانات السجل التجاري والشهادة البنكية الرسمية')}
                    </h3>
                  </div>

                  <p className="font-semibold text-brand-blue">
                    {t(
                      'Verified Regulatory and Banking Records. Last updated and audited: May 22, 2026.',
                      'سجلات نظامية وبنكية موثقة. آخر تحديث ومراجعة: 22 مايو 2026.'
                    )}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t(
                      'Under the regulations of the Ministry of Commerce and the Saudi Central Bank, Dawood Hilal Salem Alharbi For General Contracting is fully classified and compliant. Below are the official credentials authorized for procurement tenders, joint ventures, and municipal contracts.',
                      'وفقاً لأنظمة وزارة التجارة والبنك المركزي السعودي، تُعد مؤسسة داود هلال سالم الحربي للمقاولات العامة مسجلة وممتثلة بالكامل. وفيما يلي البيانات الرسمية المعتمدة للمناقصات والمشاريع المشتركة والعقود البلدية.'
                    )}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* Commercial Registration Certificate Card */}
                    <div className="border border-slate-200 bg-brand-surface p-6 rounded-xl space-y-4 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-brand-blue-light shrink-0">
                            <Building className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-[10px] text-brand-blue-light font-bold uppercase tracking-wider text-start">
                              {t('Ministry of Commerce', 'وزارة التجارة')}
                            </div>
                            <h4 className="font-heading font-extrabold text-brand-blue text-xs uppercase text-start">
                              {t('Commercial Registration', 'السجل التجاري')}
                            </h4>
                          </div>
                        </div>

                        <div className="h-px bg-slate-200"></div>

                        <div className="space-y-3 text-[11px] leading-relaxed">
                          <div>
                            <span className="text-slate-500 block text-[10px] uppercase tracking-wider text-start">
                              {t('Establishment Name', 'اسم المؤسسة')}
                            </span>
                            <span className="text-brand-blue font-semibold block text-start">
                              {t(
                                'Dawood Hilal Salem Alharbi For General Contracting Establishment',
                                'مؤسسة داود هلال سالم الحربي للمقاولات العامة'
                              )}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <span className="text-slate-500 block text-[10px] uppercase tracking-wider text-start">
                                {t('National ID / CR', 'الرقم الوطني الموحد')}
                              </span>
                              <span dir="ltr" className="text-brand-blue font-mono font-bold text-xs select-all block text-start tabular-nums">
                                7038243619
                              </span>
                            </div>
                            <div>
                              <span className="text-slate-500 block text-[10px] uppercase tracking-wider text-start">
                                {t('Release Date', 'تاريخ الإصدار')}
                              </span>
                              <span dir="ltr" className="text-slate-700 font-mono block text-start tabular-nums">
                                06/02/2024
                              </span>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <span className="text-slate-500 block text-[10px] uppercase tracking-wider text-start">
                                {t('Entity Type', 'نوع الكيان')}
                              </span>
                              <span className="text-slate-700 block text-start">
                                {t('Establishment', 'مؤسسة')}
                              </span>
                            </div>
                            <div>
                              <span className="text-slate-500 block text-[10px] uppercase tracking-wider text-start">
                                {t('Status Code', 'الحالة')}
                              </span>
                              <span className="inline-flex items-center gap-1 text-brand-green text-xs font-bold uppercase tracking-wider mt-0.5">
                                {t('Active', 'نشط')}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 mt-auto">
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200 text-[10px] text-slate-600 font-mono flex items-center gap-2">
                          <FileCheck2 className="w-4 h-4 text-brand-green shrink-0" />
                          <span>
                            {t('MOC Verified Certificate ', 'شهادة موثقة من وزارة التجارة ')}
                            <span dir="ltr">#7038243619</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* SNB IBAN Bank Account Letter Card */}
                    <div className="border border-slate-200 bg-brand-surface p-6 rounded-xl space-y-4 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-brand-green shrink-0">
                            <Landmark className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-[10px] text-brand-green font-bold uppercase tracking-wider text-start">
                              {t('Saudi National Bank (SNB)', 'البنك الأهلي السعودي (SNB)')}
                            </div>
                            <h4 className="font-heading font-extrabold text-brand-blue text-xs uppercase text-start">
                              {t('Official Bank Certificate', 'الشهادة البنكية الرسمية')}
                            </h4>
                          </div>
                        </div>

                        <div className="h-px bg-slate-200"></div>

                        <div className="space-y-3 text-[11px] leading-relaxed">
                          <div>
                            <span className="text-slate-500 block text-[10px] uppercase tracking-wider text-start">
                              {t('Account Title / Beneficiary', 'اسم الحساب / المستفيد')}
                            </span>
                            <span className="text-brand-blue font-semibold block text-start">
                              {t(
                                'Mr. Dawood Hilal Salem Alharbi For General Contracting ID',
                                'مؤسسة داود هلال سالم الحربي للمقاولات العامة'
                              )}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <span className="text-slate-500 block text-[10px] uppercase tracking-wider text-start">
                                {t('Account Number', 'رقم الحساب')}
                              </span>
                              <span dir="ltr" className="text-slate-700 font-mono select-all block text-start tabular-nums">
                                01400033795406
                              </span>
                            </div>
                            <div>
                              <span className="text-slate-500 block text-[10px] uppercase tracking-wider text-start">
                                {t('SWIFT Code (BIC)', 'رمز السويفت (SWIFT)')}
                              </span>
                              <span dir="ltr" className="text-slate-700 font-mono select-all block text-start">
                                NCBKSAJE
                              </span>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <span className="text-slate-500 block text-[10px] uppercase tracking-wider text-start">
                              {t('Verified IBAN Number', 'رقم الآيبان المعتمد (IBAN)')}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span dir="ltr" className="text-brand-blue bg-emerald-50 text-[11px] px-2 py-1.5 rounded-lg font-mono font-bold flex-grow select-all break-all tracking-wide text-center uppercase border border-emerald-200 tabular-nums">
                                SA20 1000 0001 4000 3379 5406
                              </span>
                              <button
                                onClick={copyIBAN}
                                type="button"
                                className="p-2 bg-white hover:bg-emerald-50 border border-slate-200 hover:border-brand-green rounded-lg text-brand-blue hover:text-brand-green transition duration-200 shrink-0 cursor-pointer"
                                title={t('Copy IBAN Code to Clipboard', 'نسخ رقم الآيبان')}
                              >
                                {copied ? <Check className="w-3.5 h-3.5 text-brand-green" /> : <Copy className="w-3.5 h-3.5" />}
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
                          className="w-full flex items-center justify-center gap-1.5 bg-brand-green hover:bg-brand-green-dark text-white text-[10px] font-bold py-2.5 rounded-lg uppercase tracking-wider transition-colors duration-200 text-center"
                        >
                          <span>{t('Verify Live on SNB Portal', 'التحقق عبر بوابة البنك الأهلي')}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-sky-50 border border-sky-200 rounded-xl space-y-2 mt-4">
                    <h5 className="font-heading font-extrabold text-[10px] uppercase tracking-wider text-brand-blue flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 text-brand-blue-light font-bold shrink-0" />
                      {t('Legal Audit & Corporate Validity Notice', 'إشعار المراجعة القانونية والصلاحية')}
                    </h5>
                    <p className="text-[10px] leading-relaxed text-slate-600">
                      {t(
                        'These parameters are verified and updated in accordance with Saudi Arabian commercial policies. Corporate partners or governmental procurement offices are licensed to store these indices exclusively for ongoing tender bids and active contracting works. No liability is assumed for unauthorized external duplication.',
                        'تم التحقق من هذه البيانات وتحديثها وفقاً للأنظمة التجارية في المملكة العربية السعودية. يُسمح للشركاء وإدارات المشتريات الحكومية بحفظ هذه البيانات حصرياً لأغراض المناقصات والعقود القائمة، ولا نتحمل أي مسؤولية عن أي استخدام خارجي غير مصرح به.'
                      )}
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
