import React from 'react';
import { PageBanner } from '../../components/common/PageBanner';
import { SectionHeading } from '../../components/common/SectionHeading';
import { GalleryGrid } from '../../components/gallery/GalleryGrid';
import { Link } from 'react-router-dom';
import { Calendar, MessageCircle } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { SEO } from '../../components/common/SEO';
import { getLocalBusinessSchema, getBreadcrumbSchema } from '../../utils/seoSchemas';

export const GalleryPage: React.FC = () => {
  return (
    <div>
      <SEO
        title="Pondicherry Wedding Stage & Mandap Decoration Gallery | lakdecors"
        description="Browse real photos of Pondicherry wedding stage decoration, mandap decoration in Pondicherry & traditional stage decoration at Pondicherry."
        canonicalUrl="https://www.lakdecor.com/gallery"
        keywords="Pondicherry wedding stage decoration, mandap decoration in Pondicherry, traditional stage decoration at Pondicherry, best wedding decoration at Pondicherry"
        structuredData={[
          getLocalBusinessSchema(),
          getBreadcrumbSchema([
            { name: 'Home', url: 'https://www.lakdecor.com/' },
            { name: 'Gallery', url: 'https://www.lakdecor.com/gallery' },
          ]),
        ]}
      />
      {/* Banner */}
      <PageBanner
        title="Visual Symphony Portfolio"
        subtitle="Explore our gallery of mandaps, floral arches, illuminated stage backdrops, and joyous festive settings."
        badge="OUR GALLERY"
        image="/assets/images/ai-hero-mandap.webp"
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      {/* Main Gallery Section */}
      <section className="py-20 lg:py-28 bg-[#EDE4D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="MASTERFUL PHOTOGRAPHY"
            title="Every Celebration Has A"
            highlightText="Distinct Aesthetic"
            subtitle="Click on any photograph to launch the interactive full-screen visualizer with detail captions and venue locations."
          />

          {/* Contextual Local SEO Narrative */}
          <div className="mt-6 max-w-3xl mx-auto text-center">
            <p className="text-stone-600 text-sm sm:text-base font-light leading-relaxed">
              Welcome to the official gallery of <strong className="font-semibold text-[#29251F]">lakdecors and events</strong>. Browse real photographs of our bespoke wedding mandaps, grand reception stages, thematic 1st birthday celebrations, and traditional flower decorations delivered across Pondicherry and Puducherry.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-[#7A245A]">
              <Link to="/wedding-management-in-pondicherry" className="hover:underline">
                • Wedding Management in Pondicherry
              </Link>
              <Link to="/wedding-event-management-in-pondicherry" className="hover:underline">
                • Wedding Event Management in Pondicherry
              </Link>
              <Link to="/wedding-decoration-pondicherry" className="hover:underline">
                • Wedding Decorators in Pondicherry
              </Link>
              <Link to="/birthday-decoration-pondicherry" className="hover:underline">
                • Birthday Decoration in Pondicherry
              </Link>
              <Link to="/reception-decoration-pondicherry" className="hover:underline">
                • Reception Stage Decoration Pondicherry
              </Link>
              <Link to="/event-decorators-pondicherry" className="hover:underline">
                • Event Decorators in Puducherry
              </Link>
            </div>
          </div>

          <div className="mt-12">
            <GalleryGrid showFilters={true} />
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-20 bg-[#1C1917] text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-serif font-medium mb-4">
            Inspired by what you see?
          </h2>
          <p className="text-stone-300 text-sm sm:text-base font-light mb-8">
            Let’s recreate, adapt, or completely customize one of these styles for your own celebration.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="luxury-gradient-btn px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide shadow-md flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-pink-200" />
              <span>Book Your Event Decor</span>
            </Link>
            <a
              href={`https://wa.me/91${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-white/10 hover:bg-[#25D366] border border-white/20 transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Instant Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
