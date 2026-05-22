/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AlertCircle, ArrowRight } from 'lucide-react';

interface NotFoundViewProps {
  onNavigate: (hash: string) => void;
}

export default function NotFoundView({ onNavigate }: NotFoundViewProps) {
  return (
    <div className="bg-transparent min-h-[80vh] flex items-center justify-center text-white text-center px-4 font-sans">
      <div className="space-y-6 max-w-md glass-panel bg-white/5 border border-white/10 p-8 rounded-2xl shadow-2xl relative backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#C5A059]/5 to-transparent pointer-events-none"></div>
        
        <div className="w-16 h-16 bg-[#050B16] border border-white/10 rounded-full flex items-center justify-center text-brand-gold mx-auto shadow-inner animate-pulse">
          <AlertCircle size={32} />
        </div>
        
        <div className="space-y-2 relative z-10">
          <h1 className="text-4xl font-extrabold text-brand-gold leading-none">404</h1>
          <h2 className="text-lg font-bold uppercase tracking-wide">Route Not Found</h2>
          <p className="text-xs text-slate-350 leading-relaxed font-light">
            The requested procurement url or index page does not exist inside our corporate directory.
          </p>
        </div>

        <button
          onClick={() => onNavigate('#/')}
          className="w-full bg-[#C5A059] hover:bg-brand-gold-dark text-brand-navy hover:text-white font-bold text-xs uppercase py-3.5 rounded transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
        >
          <span>Return to Corporate Home</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
