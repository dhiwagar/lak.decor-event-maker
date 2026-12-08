export const BASE_URL = 'https://www.lakdecor.com';
import { localSeoPages } from './localSeoData';
import { servicesData } from './services';
import { projectsData } from './projects';

export interface RouteSeo {
  path: string;
  canonical: string;
  title: string;
  description: string;
  keywords?: string;
  image: string;
  label: string;
  noindex?: boolean;
}

const defaultImage = '/assets/images/real/signature-royal-wedding-mandap.webp';

const core: [string, string, string, string, string][] = [
  [
    '/',
    'Wedding Planner & Decoration in Pondicherry | lakdecors and events',
    'Wedding management in Pondicherry, wedding planner & luxury wedding decoration. Kalyana mandaps, stages, birthday & corporate events. +91 95972 65450.',
    'Home',
    'wedding management in pondicherry, wedding planner in pondicherry, wedding decoration in pondicherry, marriage decoration in pondicherry, kalyana decoration pondicherry, wedding decorators in puducherry, best wedding planner pondicherry, wedding event management pondicherry, wedding stage decoration pondicherry, reception decoration pondicherry, engagement decoration pondicherry, mandap decoration pondicherry, floral wedding decoration pondicherry, south indian wedding planner pondicherry, luxury wedding decoration pondicherry, traditional marriage decoration pondicherry, birthday event management pondicherry, corporate event management pondicherry',
  ],
  [
    '/about',
    'About lakdecors and events | Wedding Planner & Decorators Pondicherry',
    'Meet lakdecors and events, a South Indian wedding planner & event management studio in Pondicherry and Puducherry crafting mandaps, stages & celebration decor.',
    'About',
    'about lakdecors and events, south indian wedding planner pondicherry, wedding management in pondicherry, wedding decorators in puducherry',
  ],
  [
    '/services',
    'Wedding & Event Management Services in Pondicherry | lakdecors and events',
    'Wedding decoration, wedding event management, birthday event management & corporate event management in Pondicherry. Explore mandaps, floral stages & themes.',
    'Services',
    'wedding event management pondicherry, wedding decoration in pondicherry, birthday event management pondicherry, corporate event management pondicherry',
  ],
  [
    '/gallery',
    'Wedding & Event Decoration Gallery Pondicherry | lakdecors and events',
    'Browse portfolio photos of wedding mandaps, kalyana decoration, reception stages, birthday themes & engagement backdrops in Pondicherry.',
    'Gallery',
    'kalyana decoration pondicherry, mandap decoration pondicherry, wedding stage decoration pondicherry, reception decoration pondicherry',
  ],
  [
    '/our-work',
    'Decoration Portfolio & Wedding Case Studies | lakdecors and events Pondicherry',
    'Explore wedding management, floral reception stages, kalyana mandaps, and birthday event setups from the lakdecors and events Pondicherry portfolio.',
    'Our Work',
    'luxury wedding decoration pondicherry, traditional marriage decoration pondicherry, wedding planner in pondicherry',
  ],
  [
    '/testimonials',
    'Client Feedback & Reviews | lakdecors and events Pondicherry',
    'Explore client feedback shared with lakdecors and events and contact our Pondicherry wedding planner & decoration team to discuss your celebration.',
    'Testimonials',
    'best wedding planner pondicherry, wedding decorators in puducherry',
  ],
  [
    '/contact',
    'Contact Wedding Planner & Decorators Pondicherry | lakdecors and events',
    'Contact lakdecors and events at +91 95972 65450 for wedding management, wedding decoration, birthday & corporate event management in Pondicherry.',
    'Contact',
    'wedding planner in pondicherry, wedding management in pondicherry, contact wedding decorators pondicherry',
  ],
];

const consolidated: Record<string, string> = {
  '/wedding-event-management-pondicherry': '/wedding-event-management-in-pondicherry',
  '/wedding-management-pondicherry': '/wedding-management-in-pondicherry',
  '/wedding-decorators-pondicherry': '/wedding-decoration-pondicherry',
  '/wedding-stage-decorators-pondicherry': '/wedding-stage-decoration-pondicherry',
  '/services/wedding-decorations': '/wedding-decoration-pondicherry',
  '/services/birthday-celebrations': '/birthday-decoration-pondicherry',
  '/services/engagement-ceremonies': '/engagement-decoration-pondicherry',
  '/services/reception-decorations': '/reception-decoration-pondicherry',
  '/services/floral-decorations': '/floral-wedding-decoration-pondicherry',
};

const routes: RouteSeo[] = [
  ...core.map(([path, title, description, label, keywords]) => ({
    path,
    title,
    description,
    keywords,
    label,
    canonical: path,
    image: defaultImage,
    noindex: path === '/testimonials',
  })),
  ...Object.values(localSeoPages).map((p) => ({
    path: p.path,
    canonical: p.path,
    title: p.metaTitle,
    description: p.metaDescription,
    keywords: p.targetKeywords?.join(', '),
    image: p.heroImage,
    label: p.h1,
  })),
  ...servicesData.map((s) => ({
    path: `/services/${s.slug}`,
    canonical: consolidated[`/services/${s.slug}`] || `/services/${s.slug}`,
    title: `${s.title} in Pondicherry | lakdecors and events`,
    description: `Explore ${s.title.toLowerCase()} in Pondicherry & Puducherry by lakdecors and events. Bespoke stages, florals & event setup. Call +91 95972 65450.`,
    keywords: `${s.title.toLowerCase()} pondicherry, ${s.tags.join(', ').toLowerCase()}, wedding management in pondicherry`,
    image: s.heroImage,
    label: s.title,
  })),
  ...projectsData.map((p) => ({
    path: `/our-work/${p.slug}`,
    canonical: `/our-work/${p.slug}`,
    title: `${p.title.replace(/^The /, '')} | lakdecors and events Pondicherry`,
    description: `View ${p.categoryLabel.toLowerCase()} design photographs from lakdecors and events in Pondicherry. Explore backdrop, colours & styling for your venue.`,
    keywords: `${p.title.toLowerCase()}, wedding decoration in pondicherry, wedding decorators in puducherry`,
    image: p.heroImage,
    label: p.title,
  })),
];

for (const path of [
  '/wedding-event-management-pondicherry',
  '/wedding-management-pondicherry',
  '/wedding-decorators-pondicherry',
  '/wedding-stage-decorators-pondicherry',
]) {
  const target = routes.find((r) => r.path === consolidated[path])!;
  routes.push({ ...target, path, canonical: target.path });
}

export const seoRoutes = routes;

export const sitemapRoutes = routes.filter(
  (r) => !r.noindex && r.canonical === r.path
);

export function getRouteSeo(pathname: string): RouteSeo {
  const path = pathname.replace(/\/+$/, '') || '/';
  return (
    routes.find((r) => r.path === path) || {
      path,
      canonical: path,
      title: 'Page Not Found | lakdecors and events',
      description: 'This page could not be found. Explore decoration services or contact lakdecors and events.',
      image: defaultImage,
      label: 'Page Not Found',
      noindex: true,
    }
  );
}

export const servicePrimaryPath = (slug: string) =>
  consolidated[`/services/${slug}`] || `/services/${slug}`;
