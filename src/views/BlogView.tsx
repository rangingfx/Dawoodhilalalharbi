/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BLOG_DATA } from '../data';
import { BLOG_AR } from '../dataAr';
import { useLanguage } from '../context/LanguageContext';
import Breadcrumbs from '../components/Breadcrumbs';
import { Calendar, User, Clock3, Search, Share2, ChevronRight, Hash, Bookmark } from 'lucide-react';

interface BlogViewProps {
  currentUrl: string;
  onNavigate: (hash: string) => void;
}

export default function BlogView({ currentUrl }: BlogViewProps) {
  const { lang, t } = useLanguage();
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [shareFeedback, setShareFeedback] = useState(false);

  useEffect(() => {
    const parseBlogQuery = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/blog/')) {
        const articleId = hash.substring(7).split('?')[0];
        if (articleId && BLOG_DATA.some(b => b.id === articleId)) {
          setActiveArticleId(articleId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }
      setActiveArticleId(null);
    };

    parseBlogQuery();
    window.addEventListener('hashchange', parseBlogQuery);
    return () => window.removeEventListener('hashchange', parseBlogQuery);
  }, [currentUrl]);

  const viewArticle = (id: string) => {
    window.location.hash = `#/blog/${id}`;
  };

  const closeArticle = () => {
    window.location.hash = '#/blog';
  };

  const handleShare = (_title: string, id: string) => {
    const url = `${window.location.origin}/#/blog/${id}`;
    navigator.clipboard.writeText(url);
    setShareFeedback(true);
    setTimeout(() => {
      setShareFeedback(false);
    }, 4000);
  };

  const getLocalizedPost = (post: (typeof BLOG_DATA)[number]) => {
    const ar = lang === 'ar' ? BLOG_AR[post.id] : undefined;
    return ar ? { ...post, ...ar } : post;
  };

  const getCategoryLabel = (enCategory: string) => {
    if (enCategory === 'all') return t('All Insights', 'جميع المقالات');
    if (lang === 'ar') {
      const sample = BLOG_DATA.find(p => p.category === enCategory);
      if (sample && BLOG_AR[sample.id]) return BLOG_AR[sample.id].category;
    }
    return enCategory;
  };

  const matchesCategory = (enCategory: string) => {
    return selectedCategory === 'all' || enCategory === selectedCategory;
  };

  const matchesSearch = (post: (typeof BLOG_DATA)[number]) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    const ar = BLOG_AR[post.id];
    return (
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      (ar && (ar.title.toLowerCase().includes(query) || ar.excerpt.toLowerCase().includes(query)))
    );
  };

  const filteredPosts = BLOG_DATA.filter(p => matchesCategory(p.category) && matchesSearch(p));
  const categories = ['all', ...Array.from(new Set(BLOG_DATA.map(p => p.category)))];
  const activeArticleRaw = BLOG_DATA.find(p => p.id === activeArticleId);
  const activeArticle = activeArticleRaw ? getLocalizedPost(activeArticleRaw) : undefined;
  const relatedArticles = activeArticleRaw
    ? BLOG_DATA.filter(p => p.id !== activeArticleRaw.id).slice(0, 2).map(getLocalizedPost)
    : [];

  return (
    <div className="bg-white min-h-screen text-brand-blue font-sans">

      {/* Header Banner */}
      <div className="bg-brand-blue pt-16 pb-12 relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1250&auto=format&fit=crop"
            alt={t('Saudi research documents layout', 'وثائق وأبحاث هندسية سعودية')}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/95 via-brand-blue-mid/90 to-brand-green-dark/80"></div>
        </div>
        <div className="relative z-10 space-y-3 px-4">
          <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest font-heading block">
            {activeArticle ? t('Deep Analysis', 'تحليل متعمق') : t('Insights & Research', 'رؤى وأبحاث')}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {activeArticle ? activeArticle.title : t('CONTRACTING INSIGHTS & UPDATES', 'رؤى وتحديثات قطاع المقاولات')}
          </h1>
          <p className="text-xs text-blue-100/90 max-w-xl mx-auto uppercase tracking-wide">
            {activeArticle
              ? t(`Published by ${activeArticle.author}`, `بقلم ${activeArticle.author}`)
              : t(
                  'Strategic research on Saudi civil engineering, concrete curing, and HSE regulations',
                  'أبحاث متخصصة حول الهندسة المدنية في المملكة ومعالجة الخرسانة ومعايير السلامة المهنية'
                )}
          </p>
        </div>
      </div>

      <Breadcrumbs
        paths={
          activeArticle
            ? [{ label: t('All Insights & Blog', 'جميع المقالات والمدونة'), hash: '#/blog' }, { label: activeArticle.title }]
            : [{ label: t('Corporate Blog', 'المدونة المؤسسية') }]
        }
      />

      {activeArticle ? (
        /* ----- A. SINGLE BLOG ARTICLE DETAILS VIEW ----- */
        <section className="py-12 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <button
              onClick={closeArticle}
              className="inline-flex items-center gap-2 text-xs font-bold text-brand-blue hover:text-brand-green border border-slate-200 hover:border-brand-green px-4 py-2 rounded-lg mb-8 uppercase transition cursor-pointer bg-brand-surface"
            >
              <span>{t('← Back to All Articles', '→ العودة إلى جميع المقالات')}</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

              {/* Left Column */}
              <div className="lg:col-span-8 space-y-8">

                <div className="h-64 sm:h-96 rounded-2xl overflow-hidden relative shadow-md border border-slate-200">
                  <img src={activeArticle.image} alt={activeArticle.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 border-b border-slate-200 pb-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-green" />
                    <span>{activeArticle.date}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-brand-blue-light" />
                    <span>{activeArticle.author}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1.5 font-medium text-brand-blue">
                    <Clock3 className="w-3.5 h-3.5 text-brand-green shrink-0" />
                    <span>{activeArticle.readingTime}</span>
                  </span>
                </div>

                <article className="max-w-none text-slate-700 leading-relaxed space-y-6 text-sm">

                  {activeArticle.id === 'saudi-vision-2030-infrastructure' && (
                    <div className="space-y-6">
                      <p className="font-medium text-base text-brand-blue font-heading">
                        {t(
                          "Saudi Arabia's contracting sector is transitioning into a high-technology, safety-critical, and highly modern industry, driven by Giga-Projects like NEOM, Qiddiya, and POSITI.",
                          'يشهد قطاع المقاولات في المملكة العربية السعودية تحولاً متسارعاً نحو صناعة حديثة تعتمد على التقنية العالية وأرقى معايير السلامة، بدفع من المشاريع الكبرى مثل نيوم والقدية.'
                        )}
                      </p>

                      <h3 className="text-lg font-bold text-brand-blue uppercase font-heading">
                        {t('1. The Impact of Giga-Projects on Contractor Standards', '1. أثر المشاريع الكبرى على معايير المقاولين')}
                      </h3>
                      <p>
                        {t(
                          'To bid and execute these massive projects successfully, civil builders must adapt to multiple strict guidelines:',
                          'للمنافسة على هذه المشاريع الضخمة وتنفيذها بنجاح، يتعيّن على شركات المقاولات الالتزام بمجموعة من المعايير الصارمة:'
                        )}
                      </p>
                      <ul className="list-disc ps-5 space-y-2">
                        <li>
                          <strong className="text-brand-blue">{t('Strict Digital Integration (BIM)', 'التكامل الرقمي الصارم (BIM)')}</strong>:{' '}
                          {t(
                            'Building Information Modeling is essential for managing architectural, civil, and mechanical dimensions safely.',
                            'أصبحت نمذجة معلومات المباني ضرورة أساسية لتنسيق الأبعاد المعمارية والمدنية والكهروميكانيكية بدقة وأمان.'
                          )}
                        </li>
                        <li>
                          <strong className="text-brand-blue">{t('Safe Workplaces', 'بيئات العمل الآمنة')}</strong>:{' '}
                          {t(
                            'High global safety standards are strictly applied across all sites, reducing the occurrence of major incident risks.',
                            'تُطبق أرفع معايير السلامة العالمية بصرامة في كافة المواقع، مما يقلل من احتمالية وقوع الحوادث الجسيمة.'
                          )}
                        </li>
                        <li>
                          <strong className="text-brand-blue">{t('High Local Content Targets', 'مستهدفات المحتوى المحلي')}</strong>:{' '}
                          {t(
                            'Contractors must purchase local materials and hire local engineering talent.',
                            'يلتزم المقاولون بتوريد المواد المحلية وتوظيف وتأهيل الكوادر الهندسية الوطنية.'
                          )}
                        </li>
                      </ul>

                      <h3 className="text-lg font-bold text-brand-blue uppercase font-heading">
                        {t('2. Embracing Modular Construction and Clean Practices', '2. تبني البناء المعياري والممارسات المستدامة')}
                      </h3>
                      <p>
                        {t(
                          'Modern projects prioritize rapid on-site assembly over slow on-site casting. Building segments are cast in high-security, climate-shielded factories and brought to the site for rapid installation. This helps avoid construction waste, improves quality and strength, and keeps project delivery speed exceptionally fast.',
                          'تُعطي المشاريع الحديثة أولوية للتركيب السريع في الموقع بدلاً من الصب التقليدي البطيء. حيث تُصنع العناصر الإنشائية داخل مصانع مجهزة ومضبوطة مناخياً ثم تُنقل للموقع للتركيب الفوري، مما يقلل الهدر ويرفع الجودة والمتانة ويسرّع وتيرة التسليم.'
                        )}
                      </p>
                    </div>
                  )}

                  {activeArticle.id === 'thermal-issues-concrete-pouring' && (
                    <div className="space-y-6">
                      <p className="font-medium text-base text-brand-blue font-heading">
                        {t(
                          'Executing massive concrete pours in climates averaging above 45°C requires precise engineering to prevent structural cracks or weak points.',
                          'يتطلب تنفيذ صبات الخرسانة الضخمة في أجواء تتجاوز حرارتها 45 درجة مئوية هندسة دقيقة لمنع التشققات الحرارية أو نقاط الضعف الإنشائي.'
                        )}
                      </p>

                      <h3 className="text-lg font-bold text-brand-blue uppercase font-heading">
                        {t('Key Protocols for Successful Hot-Weather Concrete Pours', 'البروتوكولات الأساسية لصب الخرسانة في الأجواء الحارة')}
                      </h3>
                      <ul className="list-disc ps-5 space-y-2">
                        <li>
                          <strong className="text-brand-blue">{t('Nighttime Concreting Operations', 'الصب الخرساني الليلي')}</strong>:{' '}
                          {t(
                            'Scheduling concrete casting works between 9 PM and 4 AM when ambient air temperatures are significantly lower.',
                            'جدولة أعمال صب الخرسانة بين الساعة 9 مساءً و4 فجراً عندما تنخفض درجات الحرارة المحيطة بشكل ملحوظ.'
                          )}
                        </li>
                        <li>
                          <strong className="text-brand-blue">{t('Ice-cooled Aggregates Mix', 'تبريد الخلطة بالثلج المجروش')}</strong>:{' '}
                          {t(
                            "Replacing standard water with flaked ice to bring down the fresh concrete's temperature below 30°C at placement.",
                            'استبدال جزء من مياه الخلط بالثلج المجروش لخفض حرارة الخرسانة الطازجة إلى ما دون 30 درجة مئوية عند الصب.'
                          )}
                        </li>
                        <li>
                          <strong className="text-brand-blue">{t('Liquid Retarders & Admixtures', 'المضافات ومؤخرات الشك')}</strong>:{' '}
                          {t(
                            'Adding chemical plasticizers to slow down hydration cycles safely, giving crews enough time to lay and compact the mix.',
                            'استخدام مضافات كيميائية مخصصة لتأخير زمن التفاعل بأمان، مما يمنح الفرق وقتاً كافياً للصب والدمك.'
                          )}
                        </li>
                        <li>
                          <strong className="text-brand-blue">{t('Hessian Curing Blankets', 'أغطية الخيش والمعالجة الرطبة')}</strong>:{' '}
                          {t(
                            'Utilizing heavy hessian sheets kept moist around-the-clock for at least 7 consecutive days.',
                            'استخدام أغطية خيش ثقيلة تُحفظ رطبة على مدار الساعة لمدة لا تقل عن 7 أيام متتالية.'
                          )}
                        </li>
                      </ul>
                    </div>
                  )}

                  {activeArticle.id === 'zero-accident-culture-hse' && (
                    <div className="space-y-6">
                      <p className="font-medium text-base text-brand-blue font-heading">
                        {t(
                          'Our safety record of over 4.2 million safe man-hours is built on high on-site commitment, rigorous worker training, and safety-conscious behavior.',
                          'يستند سجل السلامة لدينا الذي يتجاوز 4.2 مليون ساعة عمل آمنة إلى الالتزام الميداني الصارم والتدريب المستمر وتعزيز السلوك الوقائي.'
                        )}
                      </p>

                      <h3 className="text-lg font-bold text-brand-blue uppercase font-heading">
                        {t('The Pillars of Our Safety Strategy', 'ركائز استراتيجية السلامة لدينا')}
                      </h3>
                      <ul className="list-disc ps-5 space-y-2">
                        <li>
                          <strong className="text-brand-blue">{t('Comprehensive Toolbox Talks', 'محاضرات السلامة اليومية')}</strong>:{' '}
                          {t(
                            'Every day starts with a brief safety session matching the daily work.',
                            'يبدأ كل يوم عمل بجلسة إرشادية موجزة تركز على مخاطر المهام اليومية.'
                          )}
                        </li>
                        <li>
                          <strong className="text-brand-blue">{t('Permit-to-Work (PTW) Control', 'نظام تصاريح العمل (PTW)')}</strong>:{' '}
                          {t(
                            'For high-risk tasks such as crane lifts, deep excavations, and working in tight spaces, we require written safety approvals.',
                            'تخضع الأعمال عالية الخطورة كعمليات الرفع والحفر العميق والأماكن المحصورة لموافقات سلامة خطية مسبقة.'
                          )}
                        </li>
                        <li>
                          <strong className="text-brand-blue">{t('Mandatory Safety Wear', 'معدات الوقاية الشخصية الإلزامية')}</strong>:{' '}
                          {t(
                            'Correct and certified gear must be worn by all staff. This is verified by safety officers.',
                            'يُلزم جميع العاملين بارتداء معدات الوقاية المعتمدة والمناسبة، ويتم التحقق من ذلك يومياً عبر مسؤولي السلامة.'
                          )}
                        </li>
                        <li>
                          <strong className="text-brand-blue">{t('Active Near-Miss Tracking', 'رصد الحوادث الوشيكة')}</strong>:{' '}
                          {t(
                            'We encourage site workers to report minor safety concerns immediately before they turn into real site accidents.',
                            'نشجع العاملين في المواقع على الإبلاغ الفوري عن أي ملاحظات سلامة بسيطة قبل تحولها إلى حوادث فعلية.'
                          )}
                        </li>
                      </ul>
                    </div>
                  )}

                </article>

                <div className="pt-6 border-t border-slate-200 flex flex-wrap gap-4 text-xs text-slate-600">
                  {activeArticle.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 font-medium">
                      <Hash className="w-3 h-3 text-brand-green shrink-0" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>

              </div>

              {/* Right Column */}
              <div className="lg:col-span-4 space-y-8">

                <div className="bg-brand-blue rounded-xl p-5 text-white shadow-xl space-y-4">
                  <h4 className="text-white text-xs font-bold uppercase tracking-widest font-heading border-b border-white/15 pb-2">
                    {t('Share Article', 'مشاركة المقال')}
                  </h4>

                  <p className="text-[11px] text-blue-100/85 leading-relaxed">
                    {t(
                      'Share this research insight or regulatory brief with your estimating group, municipal partners, or engineering teams.',
                      'شارك هذا المقال التحليلي مع فرق التسعير أو الشركاء أو الفرق الهندسية لديك.'
                    )}
                  </p>

                  {shareFeedback && (
                    <div className="bg-emerald-500/20 border border-emerald-300/40 text-emerald-200 text-[10px] py-2 px-3 rounded-lg text-center">
                      {t('✓ Direct article URL copied to clipboard!', '✓ تم نسخ رابط المقال إلى الحافظة!')}
                    </div>
                  )}

                  <button
                    onClick={() => handleShare(activeArticle.title, activeArticle.id)}
                    className="w-full bg-brand-green hover:bg-brand-green-light text-white font-bold text-xs uppercase py-3 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer font-heading shadow-md"
                  >
                    <Share2 className="w-4 h-4 shrink-0" />
                    <span>{t('Copy Shareable URL', 'نسخ رابط المقال')}</span>
                  </button>
                </div>

                <div className="bg-brand-surface border border-slate-200 rounded-xl p-5 space-y-4">
                  <h5 className="text-brand-blue font-bold text-xs uppercase tracking-wide font-heading border-b border-slate-200 pb-2">
                    {t('Related Insights', 'مقالات ذات صلة')}
                  </h5>
                  <div className="space-y-4">
                    {relatedArticles.map(post => (
                      <button
                        key={post.id}
                        onClick={() => viewArticle(post.id)}
                        className="w-full text-start space-y-1.5 group cursor-pointer"
                      >
                        <span className="text-[10px] text-brand-green font-bold uppercase tracking-wider block">
                          {post.category}
                        </span>
                        <h6 className="text-brand-blue text-xs font-bold group-hover:text-brand-green transition-colors leading-snug uppercase font-heading">
                          {post.title}
                        </h6>
                        <p className="text-[11px] text-slate-600 line-clamp-2">
                          {post.excerpt}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-sky-50 border border-sky-200 p-5 rounded-xl space-y-3">
                  <Bookmark className="w-5 h-5 text-brand-blue-light shrink-0" />
                  <h5 className="text-brand-blue text-xs font-bold uppercase font-heading">
                    {t('Stay Localised', 'ابقَ على اطلاع')}
                  </h5>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {t(
                      'Bookmark our Insights platform to follow periodic adjustments in MOMRA classification rules and GCC engineering trends.',
                      'احفظ صفحة الرؤى والمقالات لمتابعة التحديثات الدورية في تصنيفات وزارة البلديات وأحدث الاتجاهات الهندسية في الخليج.'
                    )}
                  </p>
                </div>

              </div>

            </div>

          </div>
        </section>
      ) : (
        /* ----- B. CENTRAL INSIGHTS & BLOG DIRECTORY ----- */
        <section className="py-16 bg-brand-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="flex flex-col lg:flex-row gap-6 justify-between items-center mb-12 border-b border-slate-200 pb-8">

              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold tracking-wide uppercase transition-all duration-200 font-heading cursor-pointer whitespace-nowrap ${
                      selectedCategory === cat
                        ? 'bg-brand-green border-brand-green text-white shadow-sm'
                        : 'bg-white border-slate-200 text-brand-blue hover:text-brand-green hover:border-brand-green/40'
                    }`}
                  >
                    {getCategoryLabel(cat)}
                  </button>
                ))}
              </div>

              <div className="relative w-full max-w-xs">
                <Search className="absolute start-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={t('Search articles & guides...', 'ابحث في المقالات والأدلة...')}
                  className="w-full bg-white border border-slate-200 rounded-lg ps-9 pe-4 py-2 text-xs text-brand-blue outline-none focus:border-brand-green font-heading placeholder:text-slate-400"
                />
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map(rawPost => {
                const post = getLocalizedPost(rawPost);
                return (
                  <div
                    key={post.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-brand-green/40 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="h-48 overflow-hidden relative">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 via-brand-blue/20 to-transparent"></div>
                        <span className="absolute bottom-3 start-3 text-emerald-300 text-[9px] font-bold tracking-widest uppercase">
                          {post.category}
                        </span>
                      </div>

                      <div className="p-5 space-y-2.5">
                        <div className="text-[10px] text-slate-500 flex items-center gap-2 font-mono">
                          <span>{post.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{post.readingTime}</span>
                        </div>

                        <h3 className="text-brand-blue text-md font-bold uppercase font-heading group-hover:text-brand-green transition-colors">
                          {post.title}
                        </h3>

                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <button
                        onClick={() => viewArticle(post.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-green hover:text-brand-blue-light uppercase tracking-wide cursor-pointer transition-colors"
                      >
                        <span>{t('Read Full Insight', 'اقرأ المقال كاملاً')}</span>
                        <ChevronRight className="w-4 h-4 shrink-0 transition-all group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-slate-500 text-sm font-heading">
                  {t('No corporate research documents match your criteria.', 'لا توجد مقالات مطابقة لمعايير البحث.')}
                </p>
              </div>
            )}

          </div>
        </section>
      )}

    </div>
  );
}
