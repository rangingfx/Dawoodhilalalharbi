/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  iconName: string; // Will match Lucide icon keys
  shortDesc: string;
  longDesc: string;
  benefits: string[];
  process: string[];
  highlights: string[];
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'civil' | 'infrastructure' | 'industrial' | 'mep' | 'roads' | 'general';
  status: 'Completed' | 'In Progress';
  location: string;
  year: string;
  client: string;
  duration: string;
  scopeOfWork: string[];
  highlights: string[];
  image: string;
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  content: string; // Markdown or long text
  category: string;
  date: string;
  author: string;
  readingTime: string;
  image: string;
  tags: string[];
  tableOfContents?: string[];
}

export interface CareerItem {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Contract';
  experience: string;
  description: string[];
  requirements: string[];
}

export interface InquiryCategory {
  id: string;
  label: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
