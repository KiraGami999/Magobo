import type { LucideIcon } from 'lucide-react';
import {
  BookOpen,
  Briefcase,
  CalendarDays,
  Cpu,
  Home,
  Palette,
  Truck,
} from 'lucide-react';

export interface MarketingCategory {
  name: string;
  slug: string;
  description: string;
  servicesLabel: string;
  icon: LucideIcon;
}

/** Public category shortcuts — names match seeded parent categories. */
export const MARKETING_CATEGORIES: MarketingCategory[] = [
  {
    name: 'Education',
    slug: 'education',
    description: 'Tutoring, exam prep, languages and coaching.',
    servicesLabel: 'Tutoring & coaching',
    icon: BookOpen,
  },
  {
    name: 'Technology',
    slug: 'technology',
    description: 'Web, mobile, data and IT support.',
    servicesLabel: 'Web, mobile & IT',
    icon: Cpu,
  },
  {
    name: 'Home Services',
    slug: 'home-services',
    description: 'Cleaning, plumbing, electrical and repairs.',
    servicesLabel: 'Home & repairs',
    icon: Home,
  },
  {
    name: 'Transport & Delivery',
    slug: 'transport-delivery',
    description: 'Drivers, deliveries, moving and logistics.',
    servicesLabel: 'Moving & logistics',
    icon: Truck,
  },
  {
    name: 'Creative & Design',
    slug: 'creative-design',
    description: 'Design, photography, video and writing.',
    servicesLabel: 'Design & content',
    icon: Palette,
  },
  {
    name: 'Professional Services',
    slug: 'professional-services',
    description: 'Consulting, accounting, marketing and admin.',
    servicesLabel: 'Consulting & admin',
    icon: Briefcase,
  },
  {
    name: 'Events & Hospitality',
    slug: 'events-hospitality',
    description: 'Catering, MCs, décor, sound and staffing.',
    servicesLabel: 'Catering & events',
    icon: CalendarDays,
  },
];
