/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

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
    <div className="fixed bottom-6 left-6 max-w-sm z-40 glass-panel bg-white/5 border border-white/10 p-4 rounded-xl shadow-2xl animate-in slide-in-from-bottom-6 duration-500 font-sans backdrop-blur-xl">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-[#050B16] text-brand-gold rounded border border-white/5 shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="flex-grow">
          <div className="flex items-center justify-between">
            <h5 className="text-white text-xs font-bold tracking-tight uppercase">Saudi Privacy Compliance</h5>
            <button onClick={() => setVisible(false)} className="text-gray-400 hover:text-white p-0.5">
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed">
            This portal uses technical parameters to optimize project load speeds in line with the National Data Governance Regulations (NDMO) of Saudi Arabia.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={handleAccept}
              className="bg-[#C5A059] hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold text-[10px] px-3.5 py-1.5 rounded uppercase tracking-wider cursor-pointer transition-colors"
            >
              Consent & Proceed
            </button>
            <a
              href="#/privacy"
              className="text-slate-300 hover:text-white text-[10px] py-1.5 px-1 font-medium transition"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
