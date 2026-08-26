import { SITE } from '@/config/site';
import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const content = `# ${SITE.name}

> ${SITE.description}

## Pages (German - Default)

- [Home / Startseite](${SITE.url}): Webdesign, Online-Shops, KI-Lösungen und IT-Beratung in Klagenfurt
- [Leistungen](${SITE.url}/#services): Webentwicklung, Shopify, KI-Automatisierung und IT-Consulting
- [Launch-Angebot](${SITE.url}/#launch-offer): Professionelle Website ab 900 Euro ohne Baukasten
- [Showcase](${SITE.url}/#work): Ausgewählte Kundenprojekte und Plattformen
- [Über mich](${SITE.url}/#about): Lorenzo Frizzi - IT-Berater und Entwickler
- [Kontakt](${SITE.url}/#contact): Projektanfrage und Kontaktdaten

## Pages (English)

- [Home (EN)](${new URL('/en/', SITE.url).toString()}): Web design, e-commerce, AI solutions and IT consulting in Klagenfurt
- [Services (EN)](${new URL('/en/#services', SITE.url).toString()}): Web development, Shopify, AI automations, and consulting
- [Launch Offer (EN)](${new URL('/en/#launch-offer', SITE.url).toString()}): Custom business website package from 900 EUR
- [Showcase (EN)](${new URL('/en/#work', SITE.url).toString()}): Featured case studies and client projects
- [About (EN)](${new URL('/en/#about', SITE.url).toString()}): About Lorenzo Frizzi
- [Contact (EN)](${new URL('/en/#contact', SITE.url).toString()}): Direct project inquiry and contact details
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
