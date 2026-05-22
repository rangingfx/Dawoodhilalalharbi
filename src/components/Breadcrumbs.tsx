/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
  paths: { label: string; hash?: string }[];
}

export default function Breadcrumbs({ paths }: BreadcrumbsProps) {
  return (
    <nav className="flex items-center space-x-2 text-xs text-slate-400 py-4 px-6 md:px-12 bg-[#050B16]/40 border-b border-white/5 font-sans" aria-label="Breadcrumb">
      <a
        href="#/"
        className="flex items-center gap-1 hover:text-brand-gold transition-colors duration-200"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Main Home</span>
      </a>
      {paths.map((path, idx) => (
        <React.Fragment key={idx}>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
          {path.hash ? (
            <a
              href={path.hash}
              className="hover:text-brand-gold hover:underline transition-all duration-200"
            >
              {path.label}
            </a>
          ) : (
            <span className="text-brand-gold font-medium truncate">{path.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
