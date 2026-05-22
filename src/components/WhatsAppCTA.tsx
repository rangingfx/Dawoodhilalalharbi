/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MessageSquare } from 'lucide-react';

export default function WhatsAppCTA() {
  const whatsappUrl = "https://wa.me/966506488307?text=Hello%20Dawood%20Hilal%20Contracting%20Team%2C%20I%20would%20like%20to%20request%20a%20corporate%20tender%20or%20machinery%20lease%20proposal.";

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 font-sans shadow-2xl">
      {/* Dynamic Instant Dial Button */}
      <a
        href="tel:+966506488307"
        className="w-12 h-12 bg-[#050B16] border border-white/10 rounded-full flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-[#050B16] opacity-95 hover:opacity-100 transition-all duration-300 shadow-lg group pointer-events-auto"
        title="Call Dawood Hilal Now"
      >
        <Phone className="w-5 h-5 group-hover:scale-105 transition-transform shrink-0" />
      </a>

      {/* Dynamic WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group hover:scale-[1.05] relative pointer-events-auto"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="w-6 h-6 shrink-0" />
        
        {/* Luminous dynamic pulse indicator */}
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </span>
      </a>
    </div>
  );
}
