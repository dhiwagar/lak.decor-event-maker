import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollToTop } from './components/common/ScrollToTop';
import { FloatingWhatsApp } from './components/common/FloatingWhatsApp';
import { BackToTop } from './components/common/BackToTop';

// Pages
import { HomePage } from './pages/Home';
import { AboutPage } from './pages/About';
import { ServicesPage } from './pages/Services';
import { ServiceDetailsPage } from './pages/ServiceDetails';
import { GalleryPage } from './pages/Gallery';
import { OurWorkPage } from './pages/OurWork';
import { ProjectDetailsPage } from './pages/ProjectDetails';
import { TestimonialsPage } from './pages/Testimonials';
import { ContactPage } from './pages/Contact';
import { LocalSeoPage } from './pages/LocalSeo/LocalSeoPage';
import { NotFoundPage } from './pages/NotFound';

export const AppContent: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#EDE4D5] text-[#29251F] selection:bg-[#B18B59] selection:text-white">
        {/* Sticky Luxury Navbar */}
        <Navbar />

        {/* Dynamic Route Pages */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/our-work" element={<OurWorkPage />} />
            <Route path="/our-work/:slug" element={<ProjectDetailsPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Targeted Local SEO Routes for Pondicherry */}
            <Route
              path="/wedding-event-management-in-pondicherry"
              element={<LocalSeoPage customSlug="wedding-event-management-in-pondicherry" />}
            />
            <Route
              path="/wedding-event-management-pondicherry"
              element={<LocalSeoPage customSlug="wedding-event-management-in-pondicherry" />}
            />
            <Route
              path="/wedding-management-in-pondicherry"
              element={<LocalSeoPage customSlug="wedding-management-in-pondicherry" />}
            />
            <Route
              path="/wedding-management-pondicherry"
              element={<LocalSeoPage customSlug="wedding-management-in-pondicherry" />}
            />
            <Route
              path="/wedding-decoration-pondicherry"
              element={<LocalSeoPage customSlug="wedding-decoration-pondicherry" />}
            />
            <Route
              path="/wedding-decorators-pondicherry"
              element={<LocalSeoPage customSlug="wedding-decoration-pondicherry" />}
            />
            <Route
              path="/wedding-stage-decoration-pondicherry"
              element={<LocalSeoPage customSlug="wedding-stage-decoration-pondicherry" />}
            />
            <Route
              path="/wedding-stage-decorators-pondicherry"
              element={<LocalSeoPage customSlug="wedding-stage-decoration-pondicherry" />}
            />
            <Route
              path="/floral-wedding-decoration-pondicherry"
              element={<LocalSeoPage customSlug="floral-wedding-decoration-pondicherry" />}
            />
            <Route
              path="/birthday-decoration-pondicherry"
              element={<LocalSeoPage customSlug="birthday-decoration-pondicherry" />}
            />
            <Route
              path="/engagement-decoration-pondicherry"
              element={<LocalSeoPage customSlug="engagement-decoration-pondicherry" />}
            />
            <Route
              path="/reception-decoration-pondicherry"
              element={<LocalSeoPage customSlug="reception-decoration-pondicherry" />}
            />
            <Route
              path="/event-decorators-pondicherry"
              element={<LocalSeoPage customSlug="event-decorators-pondicherry" />}
            />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {/* Deep Charcoal Luxury Footer */}
        <Footer />

        {/* Floating Interactive Elements */}
        <FloatingWhatsApp />
        <BackToTop />
      </div>
    </>
  );
};

export const App: React.FC = () => <Router><AppContent /></Router>;

export default App;
