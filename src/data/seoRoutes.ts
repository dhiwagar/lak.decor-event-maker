export const BASE_URL = 'https://www.lakdecor.com';
import { localSeoPages } from './localSeoData';
import { servicesData } from './services';
import { projectsData } from './projects';
export interface RouteSeo { path: string; canonical: string; title: string; description: string; image: string; label: string; noindex?: boolean }
const defaultImage = '/assets/images/real/emerald-wedding-stage-floral-chandeliers.webp';
const core: [string,string,string,string][] = [
  ['/', 'Wedding & Event Decorators in Pondicherry | lakdecors and events', 'Explore wedding, birthday, engagement and reception decoration by lakdecors and events in Pondicherry. View our portfolio and discuss your event.', 'Home'],
  ['/about', 'About lakdecors and events | Pondicherry', 'Meet lakdecors and events, an event decoration studio serving Pondicherry and Puducherry. Explore our approach to stages, flowers and celebration styling.', 'About'],
  ['/services', 'Decoration Services in Pondicherry | lakdecors and events', 'Find wedding, birthday, engagement, reception, baby shower, Haldi and corporate decoration services in Pondicherry. Explore styles and enquire for your date.', 'Services'],
  ['/gallery', 'Wedding & Event Decoration Gallery | lakdecors and events Pondicherry', 'View lakdecors and events portfolio photos of wedding mandaps, birthday balloons, engagement backdrops and reception stages. Find ideas for your Pondicherry celebration.', 'Gallery'],
  ['/our-work', 'Decoration Portfolio & Stage Designs | lakdecors and events', 'Explore wedding mandaps, floral reception stages and birthday decoration projects from the lakdecors and events portfolio. Browse designs and discuss your preferred style.', 'Our Work'],
  ['/testimonials', 'Client Feedback | lakdecors and events', 'Explore client feedback shared with lakdecors and events and contact our Pondicherry team to discuss your own wedding, birthday or family celebration.', 'Testimonials'],
  ['/contact', 'Contact lakdecors and events | Event Decoration Pondicherry', 'Contact lakdecors and events at +91 95972 65450 for event decoration enquiries in Pondicherry. Share your venue, date and preferred decoration style.', 'Contact'],
];
const consolidated: Record<string,string> = {
  '/wedding-decorators-pondicherry': '/wedding-decoration-pondicherry',
  '/wedding-stage-decorators-pondicherry': '/wedding-stage-decoration-pondicherry',
  '/services/wedding-decorations': '/wedding-decoration-pondicherry',
  '/services/birthday-celebrations': '/birthday-decoration-pondicherry',
  '/services/engagement-ceremonies': '/engagement-decoration-pondicherry',
  '/services/reception-decorations': '/reception-decoration-pondicherry',
  '/services/floral-decorations': '/floral-wedding-decoration-pondicherry',
};
const routes: RouteSeo[] = [
  ...core.map(([path,title,description,label]) => ({path,title,description,label,canonical:path,image:defaultImage,noindex:path==='/testimonials'})),
  ...Object.values(localSeoPages).map(p => ({path:p.path,canonical:p.path,title:p.metaTitle,description:p.metaDescription,image:p.heroImage,label:p.h1})),
  ...servicesData.map(s => ({path:`/services/${s.slug}`,canonical:consolidated[`/services/${s.slug}`] || `/services/${s.slug}`,title:`${s.title} | lakdecors and events Pondicherry`,description:`Explore ${s.title.toLowerCase()} with lakdecors and events in Pondicherry and Puducherry. Discuss styles, venue requirements and a proposal for your date.`,image:s.heroImage,label:s.title})),
  ...projectsData.map(p => ({path:`/our-work/${p.slug}`,canonical:`/our-work/${p.slug}`,title:`${p.title.replace(/^The /,'')} | lakdecors and events`,description:`View ${p.categoryLabel.toLowerCase()} design photographs from the lakdecors and events portfolio. Explore the backdrop, colours and styling, then discuss ideas for your venue.`,image:p.heroImage,label:p.title})),
];
for (const path of ['/wedding-decorators-pondicherry','/wedding-stage-decorators-pondicherry']) {
  const target = routes.find(r => r.path === consolidated[path])!;
  routes.push({...target,path,canonical:target.path});
}
export const seoRoutes = routes;
export function getRouteSeo(pathname: string): RouteSeo {
  const path = pathname.replace(/\/+$/, '') || '/';
  return routes.find(r => r.path === path) || {path,canonical:path,title:'Page Not Found | lakdecors and events',description:'This page could not be found. Explore decoration services or contact lakdecors and events.',image:defaultImage,label:'Page Not Found'};
}
export const servicePrimaryPath = (slug: string) => consolidated[`/services/${slug}`] || `/services/${slug}`;
