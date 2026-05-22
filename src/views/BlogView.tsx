/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BLOG_DATA } from '../data';
import Breadcrumbs from '../components/Breadcrumbs';
import { Calendar, User, Clock3, Search, Share2, ArrowRight, ChevronRight, Hash, Bookmark } from 'lucide-react';

interface BlogViewProps {
  currentUrl: string;
  onNavigate: (hash: string) => void;
}

export default function BlogView({ currentUrl, onNavigate }: BlogViewProps) {
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [shareFeedback, setShareFeedback] = useState(false);

  // Sync Article details with URL deep linking
  useEffect(() => {
    const parseBlogQuery = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/blog/')) {
        const articleId = hash.substring(7).split('?')[0]; // Extract id like 'saudi-vision-2030-infrastructure'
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

  const handleShare = (title: string, id: string) => {
    const url = `${window.location.origin}/#/blog/${id}`;
    navigator.clipboard.writeText(url);
    setShareFeedback(true);
    setTimeout(() => {
      setShareFeedback(false);
    }, 4000);
  };

  // Filter blog posts based on category and query input
  const matchesCategory = (category: string) => {
    return selectedCategory === 'all' || category === selectedCategory;
  };

  const matchesSearch = (title: string, excerpt: string) => {
    const query = searchQuery.toLowerCase();
    return !query.trim() || title.toLowerCase().includes(query) || excerpt.toLowerCase().includes(query);
  };

  const filteredPosts = BLOG_DATA.filter(p => matchesCategory(p.category) && matchesSearch(p.title, p.excerpt));

  const categories = ['all', ...Array.from(new Set(BLOG_DATA.map(p => p.category)))];

  const activeArticle = BLOG_DATA.find(p => p.id === activeArticleId);

  // Determine related articles (excluding current)
  const relatedArticles = activeArticle
    ? BLOG_DATA.filter(p => p.id !== activeArticle.id).slice(0, 2)
    : [];

  return (
    <div className="bg-transparent min-h-screen text-slate-200 font-sans">
      
      {/* Visual Subpage Banner */}
      <div className="bg-[#050B16]/60 pt-16 pb-12 relative overflow-hidden text-center text-white border-b border-white/5 backdrop-blur-md">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1250&auto=format&fit=crop"
            alt="Saudi research documents layout"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#050B16]/80"></div>
        </div>
        <div className="relative z-10 space-y-3">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest font-heading block">
            {activeArticle ? `Deep Analysis` : `Insights & Research`}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {activeArticle ? activeArticle.title : "CONTRACTING INSIGHTS & UPDATES"}
          </h1>
          <p className="text-xs text-slate-300 max-w-xl mx-auto uppercase tracking-wide">
            {activeArticle ? `Published by ${activeArticle.author}` : "Strategic research on Saudi civil engineering, concrete curing, and HSE regulations"}
          </p>
        </div>
      </div>

      <Breadcrumbs
        paths={
          activeArticle
            ? [{ label: "All Insights & Blog", hash: "#/blog" }, { label: activeArticle.title }]
            : [{ label: "Corporate Blog" }]
        }
      />

      {activeArticle ? (
        /* ----- A. SINGLE BLOG ARTICLE DETAILS DEEP VIEW ----- */
        <section className="py-12 bg-transparent border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <button
              onClick={closeArticle}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white border border-white/10 hover:border-brand-gold px-4 py-2 rounded mb-8 uppercase transition cursor-pointer bg-white/5"
            >
              <span>← Back to All Articles</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Left Column: Post Content rendering & tags */}
              <div className="lg:col-span-8 space-y-8">
                
                {/* Image Banner */}
                <div className="h-64 sm:h-96 rounded-2xl overflow-hidden relative shadow">
                  <img src={activeArticle.image} alt={activeArticle.title} className="w-full h-full object-cover" />
                </div>

                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 border-b border-white/5 pb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{activeArticle.date}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{activeArticle.author}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded text-slate-200 font-semibold text-[10px] border border-white/5">
                    <Clock3 className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                    <span>{activeArticle.readingTime}</span>
                  </span>
                </div>

                {/* Structured post texts body (Styled manually for absolute compilation compatibility) */}
                <article className="prose prose-invert max-w-none text-slate-300 leading-relaxed space-y-6 text-sm">
                  
                  {activeArticle.id === 'saudi-vision-2030-infrastructure' && (
                    <div className="space-y-6">
                      <p className="font-medium text-base text-white font-heading">
                        Saudi Arabia's contracting sector is transitioning into a high-technology, safety-critical, and highly modern industry, driven by Giga-Projects like NEOM, Qiddiya, and POSITI.
                      </p>
                      
                      <h3 className="text-lg font-bold text-white uppercase font-heading">1. The Impact of Giga-Projects on Contractor Standards</h3>
                      <p>
                        To bid and execute these massive projects successfully, civil builders must adapt to multiple strict guidelines:
                      </p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Strict Digital Integration (BIM)</strong>: Building Information Modeling is essential for managing architectural, civil, and mechanical dimensions safely.</li>
                        <li><strong>Safe Workplaces</strong>: High global safety standards are strictly applied across all sites, reducing the occurrence of major incident risks.</li>
                        <li><strong>High Local Content Targets</strong>: Contractors must purchase local materials and hire local engineering talent.</li>
                      </ul>

                      <h3 className="text-lg font-bold text-white uppercase font-heading">2. Embracing Modular Construction and Clean Practices</h3>
                      <p>
                        Modern projects prioritize rapid on-site assembly over slow on-site casting. Building segments are cast in high-security, climate-shielded factories and brought to the site for rapid installation. This helps avoid construction waste, improves quality and strength, and keeps project delivery speed exceptionally fast.
                      </p>
                    </div>
                  )}

                  {activeArticle.id === 'thermal-issues-concrete-pouring' && (
                    <div className="space-y-6">
                      <p className="font-medium text-base text-white font-heading">
                        Executing massive concrete pours in climates averaging above 45°C requires precise engineering to prevent structural cracks or weak points.
                      </p>
                      
                      <h3 className="text-lg font-bold text-white uppercase font-heading">Key Protocols for Successful Hot-Weather Concrete Pours</h3>
                      <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Nighttime Concreting Operations</strong>: Scheduling concrete casting works between 9 PM and 4 AM when ambient air temperatures are significantly lower.</li>
                        <li><strong>Ice-cooled Aggregates Mix</strong>: Replacing standard water with flaked ice to bring down the fresh concrete's temperature below 30°C at placement.</li>
                        <li><strong>Liquid Retarders & Admixtures</strong>: Adding chemical plasticizers to slow down hydration cycles safely, giving crews enough time to lay and compact the mix.</li>
                        <li><strong>Hessian Curing blankets</strong>: Utilizing heavy hessian sheets kept moist around-the-clock for at least 7 consecutive days.</li>
                      </ul>
                    </div>
                  )}

                  {activeArticle.id === 'zero-accident-culture-hse' && (
                    <div className="space-y-6">
                      <p className="font-medium text-base text-white font-heading">
                        Our safety record of over 4.2 million safe man-hours is built on high on-site commitment, rigorous worker training, and safety-conscious behavior.
                      </p>
                      
                      <h3 className="text-lg font-bold text-white uppercase font-heading">The Pillars of Our Safety Strategy</h3>
                      <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Comprehensive Toolbox Talks</strong>: Every day starts with a brief safety session matching the daily work.</li>
                        <li><strong>Permit-to-Work (PTW) Control</strong>: For high-risk tasks such as crane lifts, deep excavations, and working in tight spaces, we require written safety approvals.</li>
                        <li><strong>Mandatory Safety Wear</strong>: Correct and certified gear must be worn by all staff. This is verified by safety officers.</li>
                        <li><strong>Active Near-Miss Tracking</strong>: We encourage site workers to report minor safety concerns immediately before they turn into real site accidents.</li>
                      </ul>
                    </div>
                  )}

                </article>

                {/* Tags block */}
                <div className="pt-6 border-t border-white/5 flex flex-wrap gap-2 text-xs">
                  {activeArticle.tags.map(tag => (
                    <span key={tag} className="bg-[#050B16] border border-white/10 text-slate-300 px-2.5 py-1 rounded flex items-center gap-1">
                      <Hash className="w-3 h-3 text-brand-gold shrink-0" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>

              </div>

              {/* Right Column: Table of Contents & Social sharing */}
              <div className="lg:col-span-4 space-y-8">
                
                {/* Sharing and actions box */}
                <div className="glass-panel rounded-xl p-5 border border-white/10 text-white shadow-xl space-y-4 relative bg-white/5 backdrop-blur-xl">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none"></div>
                  
                  <h4 className="text-white text-xs font-bold uppercase tracking-widest font-heading border-b border-white/5 pb-2">
                    Share Article
                  </h4>
                  
                  <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                    Share this research insight or regulatory brief with your estimating group, municipal partners, or engineering teams.
                  </p>

                  {shareFeedback && (
                    <div className="bg-[#050B16]/80 border border-[#C5A059]/30 text-[#C5A059] text-[10px] py-1.5 px-3 rounded text-center animate-pulse">
                      ✓ Direct article URL copied to clipboard!
                    </div>
                  )}

                  <button
                    onClick={() => handleShare(activeArticle.title, activeArticle.id)}
                    className="w-full bg-brand-gold hover:bg-brand-gold-dark text-[#050B16] font-bold text-xs uppercase py-3 rounded transition-all flex items-center justify-center gap-2 cursor-pointer font-heading shadow-md"
                  >
                    <Share2 className="w-4 h-4 shrink-0" />
                    <span>Copy Shareable URL</span>
                  </button>
                </div>

                {/* Related insights posts */}
                <div className="glass-panel border border-white/10 rounded-xl p-5 space-y-4 bg-white/5 backdrop-blur-md">
                  <h5 className="text-brand-gold font-bold text-xs uppercase tracking-wide font-heading border-b border-white/5 pb-2">
                    Related Insights
                  </h5>
                  <div className="space-y-4">
                    {relatedArticles.map(post => (
                      <button
                        key={post.id}
                        onClick={() => viewArticle(post.id)}
                        className="w-full text-left space-y-1.5 group cursor-pointer"
                      >
                        <span className="text-[11px] text-brand-gold font-bold uppercase tracking-wider block">
                          {post.category}
                        </span>
                        <h6 className="text-white text-xs font-bold group-hover:text-brand-gold transition-colors leading-snug uppercase font-heading">
                          {post.title}
                        </h6>
                        <p className="text-[11px] text-slate-400 line-clamp-2 font-light">
                          {post.excerpt}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Static bookmark advertisement */}
                <div className="glass-panel border border-white/10 p-5 rounded-xl space-y-3 relative overflow-hidden bg-white/5 backdrop-blur-sm shadow">
                  <div className="absolute top-0 left-0 w-1 h-full bg-brand-gold"></div>
                  <Bookmark className="w-5 h-5 text-brand-gold shrink-0" />
                  <h5 className="text-white text-xs font-bold uppercase font-heading">Stay Localised</h5>
                  <p className="text-[11px] text-slate-350 leading-relaxed font-light">
                    Bookmark our Insights platform to follow periodic adjustments in MOMRA classification rules and GCC engineering trends.
                  </p>
                </div>

              </div>

            </div>

          </div>
        </section>
      ) : (
        /* ----- B. CENTRAL INSIGHTS & BLOG DIRECTORY ----- */
        <section className="py-16 bg-transparent border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Search inputs + Category headers bar */}
            <div className="flex flex-col lg:flex-row gap-6 justify-between items-center mb-12 border-b border-white/5 pb-8">
              
              {/* Filter tags buttons */}
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full border text-xs font-semibold tracking-wide uppercase transition-all duration-300 font-heading cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#C5A059] border-[#C5A059] text-brand-navy font-bold hover:bg-[#C5A059]/90 shadow-md'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:text-brand-gold hover:border-brand-gold/20 backdrop-blur-sm'
                    }`}
                  >
                    {cat === 'all' ? 'All Insights' : cat}
                  </button>
                ))}
              </div>

              {/* Text search bar */}
              <div className="relative w-full max-w-xs">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search articles & guides..."
                  className="w-full bg-[#050B16]/50 border border-white/10 rounded-full pl-9 pr-4 py-2 text-xs text-white outline-none focus:border-brand-gold font-heading backdrop-blur-sm"
                />
              </div>

            </div>

            {/* Grid of articles */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map(post => (
                <div
                  key={post.id}
                  className="glass-panel border border-white/10 rounded-xl overflow-hidden hover:shadow-xl hover:border-brand-gold/30 transition-all duration-300 flex flex-col justify-between group bg-white/5 backdrop-blur-md"
                >
                  <div>
                    <div className="h-48 overflow-hidden relative">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <span className="absolute bottom-3 left-3 bg-brand-gold text-brand-navy text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded">
                        {post.category}
                      </span>
                    </div>

                    <div className="p-5 space-y-2.5">
                      <div className="text-[10px] text-slate-350 flex items-center gap-2 font-mono">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readingTime}</span>
                      </div>

                      <h3 className="text-white text-md font-bold uppercase font-heading group-hover:text-brand-gold transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-xs text-slate-300 leading-relaxed font-light line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <button
                      onClick={() => viewArticle(post.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold group-hover:text-white uppercase tracking-wide cursor-pointer"
                    >
                      <span>Read Full Insight</span>
                      <ChevronRight className="w-4 h-4 shrink-0 transition-all group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-slate-400 text-sm font-heading">No corporate research documents match your criteria.</p>
              </div>
            )}

          </div>
        </section>
      )}

    </div>
  );
}
