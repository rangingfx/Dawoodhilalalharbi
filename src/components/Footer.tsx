/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Clock, ArrowRight, Linkedin, ArrowUp } from 'lucide-react';
import { COMPANY_PROFILE } from '../data';
import { COMPANY_PROFILE_AR } from '../dataAr';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { lang, t } = useLanguage();

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    setSubscribed(true);
    setNewsEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 5000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const address = lang === 'ar' ? COMPANY_PROFILE_AR.address : COMPANY_PROFILE.address;
  const hours = lang === 'ar' ? COMPANY_PROFILE_AR.hours : COMPANY_PROFILE.hours;
  const companyName = lang === 'ar' ? COMPANY_PROFILE_AR.name : COMPANY_PROFILE.name;

  return (
    <footer className="bg-brand-blue border-t border-brand-blue-mid text-blue-100 pt-16 pb-8 relative overflow-hidden font-heading">
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute left-0 top-0 w-72 h-72 bg-sky-400/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Upper Layer */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12 border-b border-white/15">

          <div className="lg:col-span-1 space-y-4">
            <a
              href="#/"
              className="text-white hover:text-emerald-300 text-lg font-bold tracking-tight leading-none inline-block font-heading transition-colors duration-200"
            >
              {t('Dawood Hilal Alharbi', 'داود هلال الحربي')}
            </a>
            <p className="text-sm text-blue-100/80 max-w-sm leading-relaxed font-sans">
              {t(
                "Saudi Arabia's Grade 1 classified civil works, infrastructure systems, and turnkey heavy engineering contracting firm since 2011.",
                'مؤسسة مقاولات سعودية مصنفة درجة أولى في الأعمال المدنية، وشبكات البنية التحتية، والمشاريع الهندسية المتكاملة منذ عام 2011.'
              )}
            </p>
          </div>

          <div className="lg:col-span-2 bg-white/10 border border-white/15 backdrop-blur-md p-6 rounded-xl shadow-lg">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-2">
              {t('Subscribe to Saudi Industrial Insights', 'اشترك في النشرة الصناعية السعودية')}
            </h4>
            <p className="text-xs text-blue-100/80 mb-4 tracking-wide font-sans">
              {t(
                'Receive periodic corporate updates, municipal announcements, heavy plant availabilities, and Vision 2030 development briefings.',
                'احصل على آخر أخبار المؤسسة، وتحديثات المشاريع البلدية، وتوافر المعدات الثقيلة، ومستجدات رؤية 2030.'
              )}
            </p>

            {subscribed ? (
              <div className="bg-emerald-500/20 border border-emerald-300/40 text-emerald-200 text-xs px-4 py-3 rounded-lg font-medium">
                {t(
                  '✓ Thank you. Your email has been added to our corporate distribution database.',
                  '✓ شكراً لك. تم إضافة بريدك الإلكتروني إلى قائمتنا البريدية بنجاح.'
                )}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-grow">
                  <Mail className="absolute start-3 top-2.5 w-4 h-4 text-blue-300" />
                  <input
                    type="email"
                    required
                    value={newsEmail}
                    onChange={e => setNewsEmail(e.target.value)}
                    placeholder={t('Enter your corporate email address', 'أدخل بريدك الإلكتروني الرسمي')}
                    className="w-full bg-white text-brand-blue placeholder:text-slate-400 border border-white/20 rounded-lg ps-9 pe-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-emerald-400 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-brand-green hover:bg-brand-green-light text-white font-bold text-xs uppercase px-5 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{t('Join List', 'اشترك الآن')}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Middle Layer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12 font-sans">

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4 font-heading pb-2 border-b border-emerald-400/40 inline-block">
              {t('Core Contracting Pages', 'الصفحات الرئيسية')}
            </h4>
            <ul className="space-y-2.5 text-xs text-blue-100/85">
              <li><a href="#/" className="hover:text-emerald-300 transition duration-200 block py-0.5">{t('Corporate Main Home', 'الرئيسية')}</a></li>
              <li><a href="#/about" className="hover:text-emerald-300 transition duration-200 block py-0.5">{t('About Group & Heritage', 'عن المؤسسة وتاريخنا')}</a></li>
              <li><a href="#/services" className="hover:text-emerald-300 transition duration-200 block py-0.5">{t('Services Catalog List', 'دليل الخدمات')}</a></li>
              <li><a href="#/projects" className="hover:text-emerald-300 transition duration-200 block py-0.5">{t('Saudi Projects Gallery', 'معرض المشاريع')}</a></li>
              <li><a href="#/industries" className="hover:text-emerald-300 transition duration-200 block py-0.5">{t('Key Industrial Verticals', 'القطاعات المستهدفة')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4 font-heading pb-2 border-b border-emerald-400/40 inline-block">
              {t('Safety & Governance', 'السلامة والحوكمة')}
            </h4>
            <ul className="space-y-2.5 text-xs text-blue-100/85">
              <li><a href="#/safety" className="hover:text-emerald-300 transition duration-200 block py-0.5">{t('Occupational HSE Policy', 'سياسة السلامة المهنية')}</a></li>
              <li><a href="#/careers" className="hover:text-emerald-300 transition duration-200 block py-0.5">{t('Saudi National Careers', 'الوظائف والكوادر الوطنية')}</a></li>
              <li><a href="#/blog" className="hover:text-emerald-300 transition duration-200 block py-0.5">{t('Blogs & Research Insights', 'المدونة والمقالات')}</a></li>
              <li><a href="#/privacy" className="hover:text-emerald-300 transition duration-200 block py-0.5">{t('Data Protection & Privacy', 'سياسة الخصوصية وحماية البيانات')}</a></li>
              <li><a href="#/terms" className="hover:text-emerald-300 transition duration-200 block py-0.5">{t('Terms of General Use', 'الشروط والأحكام')}</a></li>
              <li><a href="#/certificates" className="hover:text-white text-emerald-300 font-semibold transition duration-200 block py-0.5">{t('Registry & Certificates', 'السجل التجاري والشهادات')}</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4 font-heading pb-2 border-b border-emerald-400/40 inline-block">
              {t('Headquarters (Riyadh)', 'المقر الرئيسي (الرياض)')}
            </h4>
            <div className="space-y-3 text-xs text-blue-100/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span dir="ltr">{COMPANY_PROFILE.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="break-all">{COMPANY_PROFILE.email}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{hours}</span>
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4 font-heading pb-2 border-b border-emerald-400/40 inline-block">
              {t('Approved Classifications', 'التصنيفات المعتمدة')}
            </h4>

            <div className="space-y-2.5 bg-white/10 p-3.5 border border-white/15 rounded-lg backdrop-blur-md">
              <div className="text-[10px] text-emerald-300 font-semibold uppercase tracking-widest font-heading">
                {t('Vision 2030 Align', 'توافق رؤية 2030')}
              </div>
              <p className="text-[11px] text-blue-100/80 leading-tight">
                {t(
                  'Proud sponsor of structural localization goals, infrastructure modernization, and deep Saudization talent schemes.',
                  'فخورون بدعم أهداف التوطين والمحتوى المحلي وتحديث البنية التحتية وتطوير الكفاءات السعودية.'
                )}
              </p>
              <div className="border border-emerald-400/35 text-emerald-300 font-extrabold text-sm py-1.5 text-center bg-brand-blue/80 rounded tracking-widest leading-none font-heading">
                VISION رؤية
                <div className="text-[9px] tracking-normal font-sans font-medium text-white mt-0.5">2030</div>
              </div>
            </div>

            <div className="text-[11px] text-sky-200/90 font-medium">
              ISO 9001 · ISO 45001 · ISO 14001 · {t('MOMRA G1', 'الدرجة الأولى')}
            </div>
          </div>

        </div>

        {/* Bottom Layer */}
        <div className="pt-8 mt-4 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-blue-200/80 font-sans">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1">
            <span>
              &copy; {new Date().getFullYear()} {companyName}. {t('All Rights Reserved.', 'جميع الحقوق محفوظة.')}
            </span>
            <span className="text-blue-300/40">|</span>
            <span>
              {t('Developed by', 'تطوير')}{' '}
              <a
                href="https://rangingfx.com"
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="text-emerald-300 hover:text-white font-semibold underline underline-offset-2 transition-colors"
              >
                RanginGfx
              </a>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition text-blue-200">
              <Linkedin className="w-4 h-4" />
            </a>
            <span className="text-blue-300/40">|</span>
            <span className="text-blue-200">
              {t('Domain:', 'النطاق:')} <span className="text-white font-semibold">{COMPANY_PROFILE.domain}</span>
            </span>
            <span className="text-blue-300/40">|</span>
            <button
              onClick={scrollToTop}
              className="bg-brand-green hover:bg-brand-green-light border border-emerald-400/30 p-2 rounded-lg text-white transition-all shrink-0 cursor-pointer"
              title={t('Scroll to Top', 'العودة إلى الأعلى')}
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
