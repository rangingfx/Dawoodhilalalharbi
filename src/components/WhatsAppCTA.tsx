/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MessageSquare } from 'lucide-react';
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
        className="bg-brand-green hover:bg-brand-green-dark text-white p-3.5 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group hover:scale-[1.05] relative pointer-events-auto"
        title={t('Chat on WhatsApp', 'تواصل عبر واتساب')}
      >
        <MessageSquare className="w-6 h-6 shrink-0" />

        <span className="absolute -top-1 -end-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
        </span>
      </a>
    </div>
  );
}
