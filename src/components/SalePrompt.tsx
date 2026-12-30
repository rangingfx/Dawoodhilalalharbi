/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { X, ExternalLink, Tag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function SalePrompt() {
  const { t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [cornerVisible, setCornerVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('sale_prompt_dismissed');
    if (!dismissed) {
      const timer = setTimeout(() => {
        setModalOpen(true);
      }, 300);
      return () => clearTimeout(timer);
    }
    setCornerVisible(true);
  }, []);

  const handleCloseModal = () => {
    sessionStorage.setItem('sale_prompt_dismissed', 'true');
    setModalOpen(false);
    setCornerVisible(true);
  };

  return (
    <>
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-blue/60 backdrop-blur-xs animate-in fade-in duration-300 font-sans"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sale-prompt-title"
          onClick={handleCloseModal}
        >
          <div
            className="relative w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-brand-blue via-brand-blue-light to-brand-green"></div>

            <button
              type="button"
              onClick={handleCloseModal}
              aria-label={t('Close notification', 'إغلاق الإشعار')}
              className="absolute top-4 end-4 p-1.5 rounded-lg text-slate-400 hover:text-brand-blue hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 sm:p-8 text-center space-y-5">
              <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-50 border border-emerald-200 text-brand-green flex items-center justify-center">
                <Tag className="w-5 h-5" />
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-brand-green font-heading block">
                  {t('Special Offer', 'عرض خاص')}
                </span>
                <h2
                  id="sale-prompt-title"
                  className="text-xl sm:text-2xl font-extrabold font-heading text-brand-blue leading-tight uppercase"
                >
                  {t('This Website Is Available For Sale', 'هذا الموقع متاح للبيع')}
                </h2>
              </div>

              <div className="py-3 px-5 rounded-xl bg-brand-surface border border-slate-200 inline-flex items-baseline justify-center gap-2">
                <span
                  dir="ltr"
                  className="text-4xl font-extrabold font-heading text-brand-green tabular-nums"
                >
                  $100
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                  {t('Only', 'فقط')}
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
                {t(
                  'Complete bilingual website (English & Arabic) ready to launch. Claim this offer directly through ',
                  'موقع متكامل ثنائي اللغة (العربية والإنجليزية) جاهز للإطلاق فوراً. تواصل معنا للشراء عبر '
                )}
                <strong dir="ltr" className="text-brand-blue font-semibold">
                  RanginGfx.com
                </strong>
                .
              </p>

              <div className="pt-1 space-y-2.5">
                <a
                  href="https://rangingfx.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-dark text-white font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-lg transition shadow-md font-heading"
                >
                  <span dir="ltr">RanginGfx.com</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="w-full text-[11px] font-semibold text-slate-500 hover:text-brand-blue py-2 transition cursor-pointer"
                >
                  {t('Continue browsing website', 'متابعة تصفح الموقع')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {!modalOpen && cornerVisible && (
        <div className="fixed bottom-6 start-6 max-w-sm z-40 bg-white border border-slate-200 p-4 rounded-xl shadow-xl animate-in slide-in-from-bottom-6 duration-500 font-sans">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-emerald-50 text-brand-green rounded-lg border border-emerald-200 shrink-0">
              <Tag className="w-5 h-5" />
            </div>
            <div className="flex-grow">
              <div className="flex items-center justify-between gap-2">
                <h5 className="text-brand-blue text-xs font-bold tracking-tight uppercase font-heading">
                  {t('Website For Sale — Just $100', 'الموقع للبيع — فقط $100')}
                </h5>
                <button
                  type="button"
                  onClick={() => setCornerVisible(false)}
                  className="text-slate-400 hover:text-brand-blue p-0.5 cursor-pointer"
                  aria-label={t('Dismiss sale notice', 'إغلاق الإشعار')}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                {t(
                  'This complete website is available for sale for just $100. Buy now at RanginGfx.com.',
                  'هذا الموقع المتكامل متاح للبيع مقابل 100$ فقط. اطلبه الآن عبر RanginGfx.com.'
                )}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <a
                  href="https://rangingfx.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-brand-green hover:bg-brand-green-dark text-white font-bold text-[10px] px-3.5 py-1.5 rounded-lg uppercase tracking-wider transition-colors font-heading"
                >
                  <span dir="ltr">RanginGfx.com</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
