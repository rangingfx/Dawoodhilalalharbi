/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  HardHat,
  Building,
  Layers,
  Factory,
  Cpu,
  Milestone,
  Compass,
  Truck,
  Wrench,
  Briefcase,
  Flame,
  Globe,
  Building2,
  Activity,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Search,
  Menu,
  X,
  ChevronRight,
  Download,
  CheckCircle,
  Calendar,
  User,
  Clock3,
  Share2,
  Send,
  ExternalLink,
  ShieldCheck,
  Award,
  BookOpen
} from 'lucide-react';

export const IconMap: Record<string, React.ComponentType<any>> = {
  HardHat,
  Building,
  Layers,
  Factory,
  Cpu,
  Milestone,
  Compass,
  Truck,
  Wrench,
  Briefcase,
  Flame,
  Globe,
  Building2,
  Activity,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Search,
  Menu,
  X,
  ChevronRight,
  Download,
  CheckCircle,
  Calendar,
  User,
  Clock3,
  Share2,
  Send,
  ExternalLink,
  ShieldCheck,
  Award,
  BookOpen
};

interface IconResolverProps {
  name: string;
  className?: string;
  size?: number;
}

export default function IconResolver({ name, className, size = 20 }: IconResolverProps) {
  const IconComponent = IconMap[name] || HardHat;
  return <IconComponent className={className} size={size} />;
}
