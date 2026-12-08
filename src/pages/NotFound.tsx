import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { PageBanner } from '../components/common/PageBanner';
export const NotFoundPage = () => <div>
  <SEO
    title="Page Not Found | lakdecors and events"
    description="This page could not be found. Explore wedding management, event decoration services, or contact lakdecors and events in Pondicherry."
    noindex={true}
  />
  <PageBanner title="Page Not Found" subtitle="Explore our decoration services or contact our team for help." image="/assets/images/real/emerald-wedding-stage-floral-chandeliers.webp" />
  <div className="py-16 text-center"><Link className="luxury-gradient-btn px-6 py-3 rounded-full" to="/services">Explore Services</Link></div>
</div>;
