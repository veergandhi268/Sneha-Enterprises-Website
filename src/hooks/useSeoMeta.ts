import { useEffect } from 'react';

export interface RouteSeoConfig {
  readonly title: string;
  readonly description: string;
  readonly canonicalUrl: string;
  readonly ogTitle?: string;
  readonly ogDescription?: string;
  readonly schemaJson?: Record<string, unknown>;
}

export const HOME_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.snehaenterprises.in/#website',
      url: 'https://www.snehaenterprises.in/',
      name: 'Sneha Enterprises',
      alternateName: 'Sneha Enterprises India',
      publisher: {
        '@id': 'https://www.snehaenterprises.in/#organization',
      },
    },
    {
      '@type': ['Organization', 'AdvertisingAgency'],
      '@id': 'https://www.snehaenterprises.in/#organization',
      name: 'Sneha Enterprises',
      alternateName: 'Sneha Enterprises Mumbai',
      url: 'https://www.snehaenterprises.in/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.snehaenterprises.in/assets/images/logo_icon.png',
      },
      image: 'https://www.snehaenterprises.in/assets/images/logo_icon.png',
      description:
        'Sneha Enterprises is a premier 360° creative advertising and branding agency with 25+ years of excellence in mainline advertising, digital marketing, web design, and media production in Mumbai.',
      telephone: '+919820142199',
      email: 'info@snehaenterprises.in',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '203, Aparna, T. P. S. III, Near Veer Savarkar Garden, Borivali (W)',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        postalCode: '400092',
        addressCountry: 'IN',
      },
      sameAs: [
        'https://www.facebook.com/share/15iHXZYsWQ/',
        'https://www.instagram.com/snehaenterprises.in/',
      ],
    },
  ],
};

function setMetaTag(selector: string, attrName: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeoMeta(config: RouteSeoConfig): void {
  useEffect(() => {
    document.title = config.title;
    setMetaTag('meta[name="description"]', 'name', 'description', config.description);

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = config.canonicalUrl;
    }

    setMetaTag('meta[property="og:url"]', 'property', 'og:url', config.canonicalUrl);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', config.ogTitle ?? config.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', config.ogDescription ?? config.description);
    setMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', config.canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', config.ogTitle ?? config.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', config.ogDescription ?? config.description);

    const ldScript = document.head.querySelector<HTMLScriptElement>('script[data-route-schema="true"]');
    if (ldScript) {
      ldScript.textContent = JSON.stringify(config.schemaJson ?? HOME_SCHEMA);
    }
  }, [config]);
}
