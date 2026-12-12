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
    'Pondicherry Wedding Stage Decoration & Event Management | lakdecors',
    'Pondicherry wedding stage decoration, mandap decoration in Pondicherry & traditional stage decoration at Pondicherry. Best wedding decoration & planner.',
    'Home',
    'Pondicherry wedding stage decoration, mandap decoration in Pondicherry, wedding planner in Pondicherry, Pondicherry event management, traditional stage decoration at Pondicherry, best wedding decoration at Pondicherry',
  ],
  [
    '/about',
    'About lakdecors and events | Wedding Planner in Pondicherry',
    'Meet lakdecors and events, a trusted wedding planner in Pondicherry and Pondicherry event management studio crafting mandap & traditional stage decor.',
    'About',
    'wedding planner in Pondicherry, Pondicherry event management, best wedding decoration at Pondicherry',
  ],
  [
    '/services',
    'Pondicherry Event Management & Stage Decoration Services | lakdecors',
    'Explore Pondicherry wedding stage decoration, mandap decoration in Pondicherry, traditional stage decoration at Pondicherry & Pondicherry event management.',
    'Services',
    'Pondicherry wedding stage decoration, mandap decoration in Pondicherry, Pondicherry event management, traditional stage decoration at Pondicherry',
  ],
  [
    '/gallery',
    'Pondicherry Wedding Stage & Mandap Decoration Gallery | lakdecors',
    'Browse real photos of Pondicherry wedding stage decoration, mandap decoration in Pondicherry & traditional stage decoration at Pondicherry.',
    'Gallery',
    'Pondicherry wedding stage decoration, mandap decoration in Pondicherry, traditional stage decoration at Pondicherry, best wedding decoration at Pondicherry',
  ],
  [
    '/our-work',
    'Best Wedding Decoration at Pondicherry Portfolio | lakdecors',
    'View best wedding decoration at Pondicherry case studies including mandap decoration in Pondicherry and traditional stage decoration at Pondicherry.',
    'Our Work',
    'best wedding decoration at Pondicherry, mandap decoration in Pondicherry, traditional stage decoration at Pondicherry, wedding planner in Pondicherry',
  ],
  [
    '/testimonials',
    'Client Feedback | lakdecors and events Pondicherry',
    'Explore client feedback for lakdecors and events and connect with our wedding planner in Pondicherry and Pondicherry event management team.',
    'Testimonials',
    'wedding planner in Pondicherry, Pondicherry event management',
  ],
  [
    '/contact',
    'Contact Wedding Planner in Pondicherry | Pondicherry Event Management',
    'Contact lakdecors and events at +91 95972 65450 for Pondicherry wedding stage decoration, mandap decoration in Pondicherry & Pondicherry event management.',
    'Contact',
    'wedding planner in Pondicherry, Pondicherry event management, Pondicherry wedding stage decoration, mandap decoration in Pondicherry',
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
