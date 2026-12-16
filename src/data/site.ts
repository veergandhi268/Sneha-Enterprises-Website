export interface NavItem {
  readonly label: string;
  readonly to: string;
  readonly isAi?: boolean;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: '✦ AI', to: '/ai', isAi: true },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
];

export const SITE_INFO = {
  brandName: 'Sneha Enterprises',
  phoneDisplay: '+91 98201 42199',
  phoneHref: 'tel:+919820142199',
  landline1Display: '99303 04621',
  landline1Href: 'tel:+919930304621',
  landline2Display: '99303 04622',
  landline2Href: 'tel:+919930304622',
  email: 'info@snehaenterprises.in',
  emailHref: 'mailto:info@snehaenterprises.in',
  chairmanEmail: 'tushargandhi@snehaenterprises.in',
  facebookUrl: 'https://www.facebook.com/share/15iHXZYsWQ/',
  instagramUrl: 'https://www.instagram.com/snehaenterprises.in/',
  whatsappUrl:
    'https://wa.me/919820142199?text=Hi%20Sneha%20Enterprises%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.',
  addressLines: [
    '203, Aparna, T. P. S. III,',
    'Near. Veer Savarkar Garden,',
    'Borivali (W), Mumbai-92',
  ],
  copyright: '© 2026 Sneha Enterprises. All Rights Reserved.',
  tagline: 'Your Ideas, Our Expertise — Together We Shine.',
} as const;
