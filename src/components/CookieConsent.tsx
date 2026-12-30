/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const hasConsent = localStorage.getItem('dawood_cookie_consent_approved');
    if (!hasConsent) {
      const timer = setTimeout(() => {
        setVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('dawood_cookie_consent_approved', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 start-6 max-w-sm z-40 bg-white border border-slate-200 p-4 rounded-xl shadow-xl animate-in slide-in-from-bottom-6 duration-500 font-sans">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-emerald-50 text-brand-green rounded border border-emerald-100 shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="flex-grow">
          <div className="flex items-center justify-between gap-2">
            <h5 className="text-brand-blue text-xs font-bold tracking-tight uppercase">
              {t('Saudi Privacy Compliance', 'الامتثال للخصوصية السعودية')}
            </h5>
            <button onClick={() => setVisible(false)} className="text-slate-400 hover:text-brand-blue p-0.5 cursor-pointer" aria-label={t('Dismiss cookie notice', 'إغلاق الإشعار')}>
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed">
            {t(
              'This portal uses technical parameters to optimize project load speeds in line with the National Data Governance Regulations (NDMO) of Saudi Arabia.',
              'يستخدم هذا الموقع ملفات تقنية لتحسين سرعة التصفح بما يتوافق مع ضوابط مكتب إدارة البيانات الوطنية (NDMO) في المملكة العربية السعودية.'
            )}
          </p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={handleAccept}
              className="bg-brand-green hover:bg-brand-green-dark text-white font-bold text-[10px] px-3.5 py-1.5 rounded uppercase tracking-wider cursor-pointer transition-colors"
            >
              {t('Consent & Proceed', 'موافق والمتابعة')}
            </button>
            <a
              href="#/privacy"
              className="text-brand-blue-light hover:text-brand-blue text-[10px] py-1.5 px-1 font-medium transition"
            >
              {t('Learn More', 'معرفة المزيد')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
