import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Heart,
  Award,
  ShieldCheck,
  Clock,
  Compass,
  Palette,
  ArrowRight,
  Phone,
  MessageCircle,
  Flower2,
  Users,
} from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { PageBanner } from '../../components/common/PageBanner';
import { SectionHeading } from '../../components/common/SectionHeading';
import { SpotlightCard } from '../../components/animations/SpotlightCard';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { SEO } from '../../components/common/SEO';
import { getLocalBusinessSchema, getBreadcrumbSchema } from '../../utils/seoSchemas';

export const AboutPage: React.FC = () => {
  const milestones = [
    {
      year: '2016',
      title: 'Humble Beginnings',
      desc: 'Founded with a passion for handcrafted floral garlands and intimate family celebrations.',
    },
    {
      year: '2019',
      title: 'Expanded to Grand Ballrooms',
      desc: 'Expanded our wedding decoration work with bespoke floral mandaps and celebration styling.',
    },
    {
      year: '2022',
      title: 'Thematic 3D Workshop',
      desc: 'Established our in-house carpentry and fabrication facility for customized 3D character props and neon backdrops.',
    },
    {
      year: '2026',
      title: '500+ Unforgettable Milestones',
      desc: 'Now welcoming wedding and event decoration enquiries in Pondicherry and Puducherry.',
    },
  ];

  return (
    <div>
      <SEO
        title="About lakdecors and events | Wedding Planner & Decorators Pondicherry"
        description="Meet lakdecors and events, a South Indian wedding planner & event management studio in Pondicherry and Puducherry crafting mandaps, stages & celebration decor."
        canonicalUrl="https://www.lakdecor.com/about"
        keywords="about lakdecors and events, south indian wedding planner pondicherry, wedding management in pondicherry, wedding decorators in puducherry"
        structuredData={[
          getLocalBusinessSchema(),
          getBreadcrumbSchema([
            { name: 'Home', url: 'https://www.lakdecor.com/' },
            { name: 'About Us', url: 'https://www.lakdecor.com/about' },
          ]),
        ]}
      />
      {/* Banner */}
      <PageBanner
        title="Our Story & Creative Philosophy"
        subtitle="Crafting extraordinary, emotionally resonant celebratory spaces where tradition blossoms into modern luxury."
        badge="lakdecors and events"
        badgeClassName="normal-case"
        image="/assets/images/ai-hero-mandap.webp"
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Brand Story Editorial Section */}
      <section className="py-20 lg:py-28 bg-[#EDE4D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Asymmetric image gallery */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-xl h-64 sm:h-80">
                  <img
                    src="/assets/images/real/signature-royal-wedding-mandap.webp"
                    alt="Floral Mandap Artistry by lakdecors and events"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="rounded-2xl p-6 bg-[#F3ECE1] border border-stone-200 shadow-sm text-center">
                  <span className="text-3xl font-serif font-bold text-[#7A245A] block">
                    {siteConfig.eventsCompleted}+
                  </span>
                  <span className="text-xs text-stone-500 font-medium">
                    Grand Celebrations Created
                  </span>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="rounded-2xl p-6 bg-[#7A245A] text-white shadow-lg text-center">
                  <Heart className="w-8 h-8 text-pink-200 mx-auto mb-2" />
                  <span className="text-3xl font-serif font-bold block">
                    {siteConfig.happyClientsPercentage}%
                  </span>
                  <span className="text-xs text-stone-200 font-light">
                    Client Referral & Joy Rate
                  </span>
                </div>
                <div className="rounded-3xl overflow-hidden shadow-xl h-64 sm:h-80">
                  <img
                    src="/assets/images/real/reception-modern-petal-stage.webp"
                    alt="Celebration Decor by lakdecors and events"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>

            {/* Right: Story Prose */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B18B59] block">
                CRAFTED WITH SOUL
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-[#29251F] leading-tight">
                Every Celebration Deserves An{' '}
                <span className="font-script text-4xl sm:text-5xl lg:text-6xl text-[#7A245A] font-normal block">
                  Extraordinary Setting
                </span>
              </h2>

              <p className="text-base text-stone-600 font-light leading-relaxed">
                At <strong>lakdecors and events</strong>, we view event
                decoration not as mere ornamentation, but as spatial storytelling.
                Whether it is the auspicious scent of Madurai malli swaying from a
                traditional wedding mandap or the joyful colors of a pastel
                safari first birthday, every stage we design is a canvas of
                emotion.
              </p>

              <p className="text-base text-stone-600 font-light leading-relaxed">
                Founded with a conviction that premium luxury decor should be
                deeply personalized and executed with flawless punctuality, our
                team brings together master florists, structural designers, and
                lighting architects under one roof.
              </p>

              <div className="pt-4 grid grid-cols-2 gap-4 border-t border-stone-200">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#EDE4D5] border border-stone-200 text-[#7A245A] flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#29251F]">
                      Bespoke Tailoring
                    </h4>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Personalized color harmonies and custom structures.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#EDE4D5] border border-stone-200 text-[#B18B59] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#29251F]">
                      Timely Delivery
                    </h4>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Ready 3 hours prior to guest arrival.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="py-20 bg-[#E4D9C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="OUR GUIDING COMPASS"
            title="Vision, Mission &"
            highlightText="Core Values"
            subtitle="The enduring artistic principles that anchor every event we undertake."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            <SpotlightCard className="bg-[#F3ECE1] p-8 rounded-3xl border border-stone-200/80 shadow-md">
              <div className="w-12 h-12 rounded-2xl bg-[#7A245A]/10 text-[#7A245A] flex items-center justify-center mb-6">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-medium text-[#29251F] mb-3">
                Our Vision
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed font-light">
                To be the most trusted and creatively revered event decoration
                studio in South India, celebrated for blending rich heritage with
                modern cinematic staging.
              </p>
            </SpotlightCard>

            <SpotlightCard className="bg-[#F3ECE1] p-8 rounded-3xl border border-stone-200/80 shadow-md">
              <div className="w-12 h-12 rounded-2xl bg-[#B18B59]/15 text-[#8E6838] flex items-center justify-center mb-6">
                <Palette className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-medium text-[#29251F] mb-3">
                Our Mission
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed font-light">
                To eliminate the stress of celebration planning by delivering
                punctual, visually magnificent, and personalized event decor that
                exceeds expectations every single time.
              </p>
            </SpotlightCard>

            <SpotlightCard className="bg-[#F3ECE1] p-8 rounded-3xl border border-stone-200/80 shadow-md">
              <div className="w-12 h-12 rounded-2xl bg-[#7A245A]/10 text-[#7A245A] flex items-center justify-center mb-6">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-medium text-[#29251F] mb-3">
                Our Values
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed font-light">
                Artistic integrity, respectful cultural observance, temperature-safe
                fresh botanicals, safety-engineered staging, and heartfelt
                service.
              </p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Milestones / Journey */}
      <section className="py-20 bg-[#1C1917] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="OUR JOURNEY"
            title="A Decade of"
            highlightText="Unforgettable Moments"
            subtitle="From our very first flower garland to 500+ landmark celebrations."
            light={true}
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, idx) => (
              <div
                key={m.year}
                className="p-6 rounded-2xl bg-stone-900 border border-stone-800 relative"
              >
                <span className="text-3xl font-serif font-bold text-amber-200 block mb-2">
                  {m.year}
                </span>
                <h4 className="text-base font-semibold text-white mb-2">
                  {m.title}
                </h4>
                <p className="text-xs text-stone-400 font-light leading-relaxed">
                  {m.desc}
                </p>
                <span className="absolute top-6 right-6 text-xs text-[#B18B59]">
                  0{idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#EDE4D5] text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#29251F] mb-4">
            Ready to bring your dream celebration to life?
          </h2>
          <p className="text-stone-600 text-sm sm:text-base font-light mb-8">
            Speak directly with our senior event stylists today. We are always happy to explore themes, colors, and layout possibilities.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="luxury-gradient-btn px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide shadow-md"
            >
              Book A Free Consultation
            </Link>
            <a
              href={`https://wa.me/91${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full text-sm font-semibold text-[#29251F] bg-[#F3ECE1] border border-stone-200 hover:border-[#B18B59] hover:text-[#7A245A] transition-all shadow-sm flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Specialist ({siteConfig.phoneDisplay})</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
