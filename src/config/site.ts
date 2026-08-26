export const SITE = {
  name: 'LF IT Services',
  title: 'Webdesign, Online Shops & KI-Lösungen in Klagenfurt | LF IT Services',
  description: 'Lorenzo Frizzi entwickelt schnelle Websites, Online-Shops, Individualsoftware und KI-Automatisierungen für Unternehmen in Klagenfurt, Österreich und Italien.',
  titleEn: 'Web Design, Online Shops & AI Solutions in Klagenfurt | LF IT Services',
  descriptionEn: 'Lorenzo Frizzi builds fast websites, online shops, custom software and AI automations for businesses in Klagenfurt, Austria and Italy.',
  lang: 'de',
  url:
    (typeof process !== 'undefined' && process.env.SITE_URL) ||
    'https://lorenzo-it.com',
  twitterHandle: '@lfitservices',
  socials: {
    instagram: 'https://www.instagram.com/lf.it.services',
  },
} as const;

export type SiteConfig = typeof SITE;
