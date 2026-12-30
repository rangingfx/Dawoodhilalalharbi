/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AlertCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface NotFoundViewProps {
  onNavigate: (hash: string) => void;
}

export default function NotFoundView({ onNavigate }: NotFoundViewProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-brand-surface min-h-[80vh] flex items-center justify-center text-brand-blue text-center px-4 font-sans">
      <div className="space-y-6 max-w-md bg-white border border-slate-200 p-8 rounded-2xl shadow-xl relative">
        <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center text-brand-green mx-auto">
          <AlertCircle size={32} />
        </div>

        <div className="space-y-2 relative z-10">
          <h1 className="text-4xl font-extrabold text-brand-blue leading-none tabular-nums">404</h1>
          <h2 className="text-lg font-bold uppercase tracking-wide text-brand-green">
            {t('Route Not Found', 'الصفحة غير موجودة')}
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t(
              'The requested procurement url or index page does not exist inside our corporate directory.',
              'الرابط المطلوب غير موجود ضمن صفحات الموقع الرسمية.'
            )}
          </p>
        </div>

        <button
          onClick={() => onNavigate('#/')}
          className="w-full bg-brand-green hover:bg-brand-green-dark text-white font-bold text-xs uppercase py-3.5 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
        >
          <span>{t('Return to Corporate Home', 'العودة إلى الرئيسية')}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
