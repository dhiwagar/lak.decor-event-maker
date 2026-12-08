import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppContent } from './App';
import { seoRoutes, sitemapRoutes, getRouteSeo, BASE_URL } from './data/seoRoutes';
import { localSeoPages } from './data/localSeoData';
import { servicesData } from './data/services';
import {
  getFullSiteGraphSchema,
  getLocalBusinessSchema,
  getServiceSchema,
  getFaqSchema,
} from './utils/seoSchemas';

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppContent />
      </StaticRouter>
    </StrictMode>
  );
}

export {
  BASE_URL,
  seoRoutes,
  sitemapRoutes,
  getRouteSeo,
  localSeoPages,
  servicesData,
  getFullSiteGraphSchema,
  getLocalBusinessSchema,
  getServiceSchema,
  getFaqSchema,
};
