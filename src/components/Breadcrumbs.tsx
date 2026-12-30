/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BreadcrumbsProps {
  paths: { label: string; hash?: string }[];
}

export default function Breadcrumbs({ paths }: BreadcrumbsProps) {
  const { t } = useLanguage();

  return (
    <nav className="flex items-center gap-2 text-xs text-slate-600 py-4 px-6 md:px-12 bg-brand-surface border-b border-slate-200 font-sans" aria-label="Breadcrumb">
      <a
        href="#/"
        className="flex items-center gap-1 hover:text-brand-green transition-colors duration-200 whitespace-nowrap"
      >
        <Home className="w-3.5 h-3.5 shrink-0" />
        <span>{t('Main Home', 'الرئيسية')}</span>
      </a>
      {paths.map((path, idx) => (
        <React.Fragment key={idx}>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 rtl:rotate-180" />
          {path.hash ? (
            <a
              href={path.hash}
              className="hover:text-brand-green hover:underline transition-all duration-200 whitespace-nowrap"
            >
              {path.label}
            </a>
          ) : (
            <span className="text-brand-green font-semibold truncate">{path.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
