/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function WhatsAppCTA() {
  const { lang, t } = useLanguage();
  const message = lang === 'ar'
    ? 'مرحباً فريق داود هلال الحربي للمقاولات، أرغب في الاستفسار عن عرض سعر لمشروع أو تأجير معدات.'
    : 'Hello Dawood Hilal Contracting Team, I would like to request a corporate tender or machinery lease proposal.';
  const whatsappUrl = `https://wa.me/966506488307?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 end-6 z-40 flex flex-col gap-3 font-sans">
      <a
        href="tel:+966506488307"
        className="w-12 h-12 bg-brand-blue border border-brand-blue-mid rounded-full flex items-center justify-center text-white hover:bg-brand-blue-light transition-all duration-300 shadow-lg group pointer-events-auto"
        title={t('Call Dawood Hilal Now', 'اتصل بداود هلال الحربي الآن')}
      >
        <Phone className="w-5 h-5 group-hover:scale-105 transition-transform shrink-0" />
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group hover:scale-[1.05] relative pointer-events-auto"
        title={t('Chat on WhatsApp', 'تواصل عبر واتساب')}
        aria-label={t('Chat on WhatsApp', 'تواصل عبر واتساب')}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-7 h-7 shrink-0"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29Z" />
        </svg>

        <span className="absolute -top-0.5 -end-0.5 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
        </span>
      </a>
    </div>
  );
}
