import { siteConfig } from '../data/siteConfig';

const BASE_URL = 'https://www.lakdecor.com';

export const getLocalBusinessSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${BASE_URL}/#localbusiness`,
    name: siteConfig.name,
    alternateName: ['lakdecors and events', 'lakdecor', 'LAK Event Maker'],
    description:
      'Pondicherry wedding stage decoration, mandap decoration in Pondicherry, traditional stage decoration at Pondicherry, best wedding decoration at Pondicherry, wedding planner in Pondicherry, and Pondicherry event management studio.',
    url: BASE_URL,
    telephone: `+91${siteConfig.phone}`,
    email: siteConfig.email,
    priceRange: '₹₹ - ₹₹₹',
    image: [
      `${BASE_URL}/assets/images/real/signature-royal-wedding-mandap.webp`,
      `${BASE_URL}/assets/images/real/reception-modern-petal-stage.webp`,
      `${BASE_URL}/assets/images/real/birthday-sarvesh-balloon-clouds.webp`,
    ],
    logo: `${BASE_URL}/favicon-512.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.pincode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 12.0238,
      longitude: 79.8542,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '21:00',
      },
    ],
    sameAs: [
      siteConfig.social.instagram,
      siteConfig.social.facebook,
      siteConfig.social.pinterest,
    ],
    areaServed: [
      {
        '@type': 'City',
        name: 'Pondicherry',
      },
      {
        '@type': 'City',
        name: 'Puducherry',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Cuddalore',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Villupuram',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Chennai ECR',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Event Decoration Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Pondicherry Wedding Stage Decoration',
            description: 'Custom Pondicherry wedding stage decoration and traditional stage decoration at Pondicherry with couple seating and calibrated lighting.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Mandap Decoration in Pondicherry',
            description: 'Authentic mandap decoration in Pondicherry with carved temple pillars, fresh Madurai jasmine, and brass urlis.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Wedding Planner in Pondicherry',
            description: 'Trusted wedding planner in Pondicherry delivering end-to-end celebration design and venue coordination.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Pondicherry Event Management',
            description: 'Complete Pondicherry event management for weddings, receptions, engagements, birthdays, and corporate galas.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Traditional Stage Decoration at Pondicherry',
            description: 'Sacred traditional stage decoration at Pondicherry featuring heritage woodwork, banana trees, and fresh floral garlands.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Best Wedding Decoration at Pondicherry',
            description: 'Bespoke luxury and best wedding decoration at Pondicherry tailored for halls, resorts, and outdoor lawns.',
          },
        },
      ],
    },
  };
};

export interface ServiceSchemaOptions {
  name: string;
  description: string;
  url?: string;
  path?: string;
  image: string;
  serviceType?: string;
}

export function getServiceSchema(options: ServiceSchemaOptions): Record<string, any>;
export function getServiceSchema(serviceName: string, description: string, path: string, image: string): Record<string, any>;
export function getServiceSchema(
  arg1: string | ServiceSchemaOptions,
  arg2?: string,
  arg3?: string,
  arg4?: string
): Record<string, any> {
  let name = '';
  let description = '';
  let rawUrl = '';
  let image = '';
  let serviceType = '';

  if (typeof arg1 === 'object') {
    name = arg1.name;
    description = arg1.description;
    rawUrl = arg1.url || arg1.path || '';
    image = arg1.image;
    serviceType = arg1.serviceType || arg1.name;
  } else {
    name = arg1;
    description = arg2 || '';
    rawUrl = arg3 || '';
    image = arg4 || '';
    serviceType = arg1;
  }

  const url = rawUrl.startsWith('http') ? rawUrl : `${BASE_URL}${rawUrl.startsWith('/') ? rawUrl : `/${rawUrl}`}`;
  const fullImage = image.startsWith('http') ? image : `${BASE_URL}${image.startsWith('/') ? image : `/${image}`}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: serviceType,
    name: name,
    description: description,
    url: url,
    image: fullImage,
    provider: {
      '@type': 'LocalBusiness',
      name: siteConfig.name,
      telephone: `+91${siteConfig.phone}`,
      url: BASE_URL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
        addressLocality: siteConfig.address.city,
        addressRegion: siteConfig.address.state,
        postalCode: siteConfig.address.pincode,
        addressCountry: 'IN',
      },
    },
    areaServed: {
      '@type': 'City',
      name: 'Pondicherry',
    },
  };
}

export const getBreadcrumbSchema = (items: Array<{ name: string; url: string }>) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${BASE_URL}${item.url}`,
    })),
  };
};

export const getFullSiteGraphSchema = (options?: {
  pageTitle?: string;
  pageDescription?: string;
  pageUrl?: string;
  breadcrumbs?: Array<{ name: string; url: string }>;
}) => {
  const pageUrl = options?.pageUrl || `${BASE_URL}/`;
  const pageTitle = options?.pageTitle || `Wedding Decorators in Pondicherry | ${siteConfig.name}`;
  const pageDescription =
    options?.pageDescription ||
    'Discover exquisite wedding, birthday, engagement & reception decorations in Pondicherry. Explore our luxury portfolio & plan your event with lakdecors and events.';
  const breadcrumbs = options?.breadcrumbs || [{ name: 'Home', url: `${BASE_URL}/` }];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: `${BASE_URL}/`,
        name: siteConfig.name,
        description: 'Wedding and Event Decorators in Pondicherry',
        publisher: {
          '@id': `${BASE_URL}/#organization`,
        },
        potentialAction: [
          {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: `${BASE_URL}/gallery?search={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
          },
        ],
        inLanguage: 'en-US',
      },
      {
        '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
        '@id': `${BASE_URL}/#organization`,
        name: siteConfig.name,
        alternateName: ['lakdecors and events', 'lakdecor', 'LAK Event Maker'],
        url: `${BASE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          '@id': `${BASE_URL}/#logo`,
          inLanguage: 'en-US',
          url: `${BASE_URL}/favicon-512.png`,
          contentUrl: `${BASE_URL}/favicon-512.png`,
          width: 512,
          height: 512,
          caption: siteConfig.name,
        },
        image: {
          '@id': `${BASE_URL}/#logo`,
        },
        telephone: `+91${siteConfig.phone}`,
        email: siteConfig.email,
        priceRange: '₹₹ - ₹₹₹',
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.state,
          postalCode: siteConfig.address.pincode,
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 12.0238,
          longitude: 79.8542,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '09:00',
            closes: '21:00',
          },
        ],
        sameAs: [
          siteConfig.social.instagram,
          siteConfig.social.facebook,
          siteConfig.social.pinterest,
        ].filter(Boolean),
        areaServed: [
          { '@type': 'City', name: 'Pondicherry' },
          { '@type': 'City', name: 'Puducherry' },
          { '@type': 'AdministrativeArea', name: 'Cuddalore' },
          { '@type': 'AdministrativeArea', name: 'Villupuram' },
          { '@type': 'AdministrativeArea', name: 'Chennai ECR' },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageTitle,
        isPartOf: {
          '@id': `${BASE_URL}/#website`,
        },
        about: {
          '@id': `${BASE_URL}/#organization`,
        },
        description: pageDescription,
        breadcrumb: {
          '@id': `${pageUrl}#breadcrumb`,
        },
        inLanguage: 'en-US',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: b.url.startsWith('http') ? b.url : `${BASE_URL}${b.url.startsWith('/') ? b.url : `/${b.url}`}`,
        })),
      },
    ],
  };
};

export const getFaqSchema = (faqs: Array<{ question: string; answer: string }>) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
};
