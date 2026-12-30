/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Search, Phone, ArrowRight } from 'lucide-react';
import { SERVICES_DATA, BLOG_DATA } from '../data';
import { SERVICES_AR, BLOG_AR } from '../dataAr';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  currentHash: string;
}

export default function Navbar({ currentHash }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ type: string; title: string; link: string }[]>([]);
  const { lang, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
  }, [currentHash]);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const results: { type: string; title: string; link: string }[] = [];

    SERVICES_DATA.forEach(s => {
      const ar = SERVICES_AR[s.id];
      const title = lang === 'ar' && ar ? ar.title : s.title;
      const desc = lang === 'ar' && ar ? ar.shortDesc : s.shortDesc;
      if (
        title.toLowerCase().includes(query) ||
        desc.toLowerCase().includes(query) ||
        s.title.toLowerCase().includes(query)
      ) {
        results.push({ type: t('Service', 'خدمة'), title, link: `#/services?id=${s.id}` });
      }
    });

    BLOG_DATA.forEach(b => {
      const ar = BLOG_AR[b.id];
      const title = lang === 'ar' && ar ? ar.title : b.title;
      const excerpt = lang === 'ar' && ar ? ar.excerpt : b.excerpt;
      if (
        title.toLowerCase().includes(query) ||
        excerpt.toLowerCase().includes(query) ||
        b.title.toLowerCase().includes(query)
      ) {
        results.push({ type: t('Insight / Blog', 'مقال / رؤية'), title, link: `#/blog/${b.id}` });
      }
    });

    const pages = [
      { title: t('About Us', 'من نحن'), link: '#/about' },
      { title: t('Project Catalog', 'المشاريع المنفذة'), link: '#/projects' },
      { title: t('Industries Serviced', 'القطاعات المستهدفة'), link: '#/industries' },
      { title: t('Safety & Quality', 'السلامة والجودة'), link: '#/safety' },
      { title: t('Careers', 'الوظائف'), link: '#/careers' },
      { title: t('Contact Saudi HQ Offices', 'تواصل مع مكاتبنا'), link: '#/contact' }
    ];

    pages.forEach(p => {
      if (p.title.toLowerCase().includes(query)) {
        results.push({ type: t('Company Page', 'صفحة الشركة'), title: p.title, link: p.link });
      }
    });

    setSearchResults(results.slice(0, 5));
  }, [searchQuery, lang]);

  const menuItems = [
    { label: t('Home', 'الرئيسية'), hash: '#/' },
    { label: t('About Us', 'من نحن'), hash: '#/about' },
    { label: t('Services', 'خدماتنا'), hash: '#/services' },
    { label: t('Projects', 'المشاريع'), hash: '#/projects' },
    { label: t('Industries', 'القطاعات'), hash: '#/industries' },
    { label: t('Safety & Quality', 'السلامة والجودة'), hash: '#/safety' },
    { label: t('Careers', 'الوظائف'), hash: '#/careers' },
    { label: t('Insights & Blog', 'المدونة'), hash: '#/blog' },
    { label: t('Contact', 'تواصل معنا'), hash: '#/contact' }
  ];

  const handleSearchItemClick = (link: string) => {
    setSearchOpen(false);
    setSearchQuery('');
    window.location.hash = link;
  };

  return (
    <>
      {/* Top micro announcement bar */}
      <div className="bg-brand-blue py-1.5 px-6 md:px-12 border-b border-brand-blue-mid text-xs text-blue-50 flex justify-between items-center gap-4 z-50 relative font-heading">
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex items-center gap-1.5 truncate">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0"></span>
            <span className="truncate">
              {t('Vision 2030 Local Content Classified Contractor', 'مقاول مصنف ضمن المحتوى المحلي لرؤية 2030')}
            </span>
          </span>
          <span className="hidden md:inline text-blue-300/60">|</span>
          <span className="hidden md:inline text-sky-100 whitespace-nowrap">
            {t('MOMRA First Grade Certified', 'معتمد درجة أولى لدى وزارة البلديات')}
          </span>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <a href="tel:+966506488307" className="hover:text-emerald-300 flex items-center gap-1 transition-colors duration-200 whitespace-nowrap shrink-0" dir="ltr">
            <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
            <span>+966 50 648 8307</span>
          </a>
          <span className="hidden sm:inline text-sky-100 whitespace-nowrap">
            {t('Riyadh Office', 'مكتب الرياض')}
          </span>
        </div>
      </div>

      <header
        className={`sticky top-0 w-full z-40 transition-all duration-300 font-heading ${
          scrolled
            ? 'bg-white/95 border-b border-slate-200 shadow-md py-2 backdrop-blur-xl'
            : 'bg-white border-b border-slate-200/80 py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-16">

            {/* Corporate Logo (Text Only) */}
            <a
              href="#/"
              className="text-brand-blue hover:text-brand-green text-base sm:text-lg font-bold tracking-tight leading-none font-heading transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {t('Dawood Hilal Alharbi', 'داود هلال الحربي')}
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-5">
              {menuItems.map((item, idx) => {
                const isActive = item.hash === '#/'
                  ? currentHash === '#/' || currentHash === ''
                  : currentHash.startsWith(item.hash.split('?')[0]);
                return (
                  <a
                    key={idx}
                    href={item.hash}
                    className={`text-xs tracking-wide font-semibold relative py-1.5 transition-all duration-200 uppercase whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-brand-green'
                        : 'text-brand-blue/80 hover:text-brand-blue-light'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-green rounded-full" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Actions Bar */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 border border-slate-200 text-brand-blue hover:text-brand-green hover:border-brand-green/40 rounded-lg bg-brand-surface transition-all cursor-pointer"
                title={t('Search website content', 'البحث في الموقع')}
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                onClick={toggleLanguage}
                className="text-xs tracking-wider px-3 py-1.5 border border-brand-blue-light/30 text-brand-blue-light hover:bg-brand-blue-light hover:text-white rounded-lg font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                aria-label={t('Switch to Arabic', 'التبديل إلى الإنجليزية')}
              >
                {lang === 'en' ? 'العربية' : 'English'}
              </button>

              <a
                href="#/contact"
                className="bg-brand-green hover:bg-brand-green-dark text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all flex items-center gap-2 tracking-wide uppercase shadow-sm whitespace-nowrap shrink-0"
              >
                <span>{t('Request Pricing', 'اطلب تسعير')}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </a>
            </div>

            {/* Mobile Actions & Hamburger */}
            <div className="flex items-center lg:hidden gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-brand-blue hover:text-brand-green cursor-pointer"
                title={t('Search Content', 'البحث')}
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={toggleLanguage}
                className="text-[11px] px-2.5 py-1 border border-brand-blue-light/30 text-brand-blue-light rounded-md font-semibold cursor-pointer whitespace-nowrap"
              >
                {lang === 'en' ? 'عربي' : 'EN'}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-brand-blue hover:text-brand-green cursor-pointer"
                aria-label={t('Toggle navigation drawer', 'فتح أو إغلاق القائمة')}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-brand-blue/50 backdrop-blur-sm flex items-start justify-center pt-24 px-4 font-heading">
          <div className="bg-white border border-slate-200 w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-4 bg-brand-blue flex items-center justify-between">
              <div className="flex items-center gap-2 text-white">
                <Search className="w-5 h-5 text-emerald-400" />
                <span className="font-semibold text-sm">{t('Search Corporate Records', 'البحث في سجلات المؤسسة')}</span>
              </div>
              <button
                onClick={() => setSearchOpen(false)}
                className="text-blue-100 hover:text-white p-1 cursor-pointer"
                aria-label={t('Close search', 'إغلاق البحث')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={t(
                  'Search civil construction, infrastructure, roads, blogs...',
                  'ابحث عن الإنشاءات المدنية، البنية التحتية، الطرق، المقالات...'
                )}
                className="w-full bg-brand-surface border border-slate-200 rounded-lg p-3 text-brand-blue text-sm outline-none focus:border-brand-green transition placeholder:text-slate-400"
                autoFocus
              />

              <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
                {searchResults.length > 0 ? (
                  searchResults.map((res, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearchItemClick(res.link)}
                      className="w-full text-start p-3 hover:bg-emerald-50/70 rounded-lg border border-transparent hover:border-brand-green/20 transition-all flex justify-between items-center group cursor-pointer"
                    >
                      <div>
                        <div className="text-[10px] text-brand-green font-semibold uppercase tracking-widest">{res.type}</div>
                        <div className="text-sm text-brand-blue font-medium group-hover:text-brand-green transition-colors">{res.title}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-green transition-colors shrink-0 rtl:rotate-180" />
                    </button>
                  ))
                ) : searchQuery ? (
                  <div className="text-center py-6 text-slate-500 text-sm">
                    {t(`No contracting records match "${searchQuery}"`, `لا توجد نتائج مطابقة لـ "${searchQuery}"`)}
                  </div>
                ) : (
                  <div className="p-2 space-y-2">
                    <span className="text-[11px] text-slate-500 font-medium uppercase tracking-wider block">
                      {t('Suggested queries:', 'عمليات بحث مقترحة:')}
                    </span>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {(lang === 'ar'
                        ? ['المقاولات العامة', 'البنية التحتية', 'الطرق', 'المعدات الثقيلة', 'نيوم']
                        : ['Civil Construction', 'Infrastructure', 'Road Construction', 'Heavy Equipment', 'NEOM']
                      ).map(item => (
                        <button
                          key={item}
                          onClick={() => setSearchQuery(item)}
                          className="bg-brand-surface text-brand-blue hover:text-brand-green border border-slate-200 hover:border-brand-green/30 px-2.5 py-1 rounded-md cursor-pointer transition-colors"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[104px] bg-brand-blue/40 backdrop-blur-sm z-40 lg:hidden overflow-y-auto font-heading">
          <div className="bg-white px-4 py-6 space-y-2 shadow-xl border-t border-slate-200 animate-in slide-in-from-top-4 duration-300">
            {menuItems.map((item, idx) => {
              const isActive = item.hash === '#/'
                ? currentHash === '#/' || currentHash === ''
                : currentHash.startsWith(item.hash.split('?')[0]);
              return (
                <a
                  key={idx}
                  href={item.hash}
                  className={`block py-3 px-4 rounded-lg text-sm font-semibold tracking-wide uppercase transition-all duration-200 ${
                    isActive
                      ? 'bg-emerald-50 text-brand-green'
                      : 'text-brand-blue hover:text-brand-green hover:bg-brand-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="pt-6 border-t border-slate-200 flex flex-col gap-3 px-4 text-center">
              <a
                href="tel:+966506488307"
                className="border border-brand-blue-light/40 text-brand-blue-light hover:bg-sky-50 py-3 rounded-lg text-sm font-semibold tracking-wide uppercase flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{t('Call Main Office', 'اتصل بالمكتب الرئيسي')}</span>
              </a>
              <a
                href="#/contact"
                className="bg-brand-green hover:bg-brand-green-dark text-white py-3 rounded-lg text-sm font-bold tracking-wide uppercase shadow-sm transition-colors"
              >
                {t("Let's Partner Up", 'لنبدأ الشراكة')}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
