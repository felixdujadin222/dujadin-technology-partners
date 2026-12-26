/**
 * Central site configuration for Dujadin Technology Partners.
 * Change companyName / shortName here to update the wordmark and legal references site-wide.
 */
export const SITE_CONFIG = {
  companyName: 'Dujadin Technology Partners',
  shortName: 'Dujadin',
  wordmarkSuffix: 'Technology Partners',
  domain: 'dujadin.ct.ws',
  siteUrl: 'https://dujadin.ct.ws',
  location: 'Lagos, Nigeria',
  region: 'Nigeria',
  tagline: 'Secure, connected, intelligent technology for growing organizations.',
  corePromise: 'Our AI finds and proposes. Our engineers verify. You approve.',
  primaryCtaLabel: 'Book a free IT and systems health check',
  // Replace with your live scheduling link (e.g. Cal.com or Calendly)
  bookingUrl: '/contact?intent=health-check',
  contact: {
    email: 'felisdujadin22@gmail.com',
    phone: '+234 9033800523',
    whatsappNumber: '2349033800523', // Digits only for wa.me link
    whatsappPrefill:
      'Hello Dujadin Technology Partners, I would like to book a free IT and systems health check.',
    address: 'Lagos, Nigeria',
    // Optional: set a Formspree or backend webhook URL for live form email notifications
    formEndpoint: '',
  },
  navLinks: [
    { label: 'Services', to: '/services' },
    { label: 'Packages', to: '/packages' },
    { label: 'How We Use AI', to: '/how-we-use-ai' },
    { label: 'Security & Trust', to: '/security-and-trust' },
    { label: 'About', to: '/about' },
    { label: 'Resources', to: '/resources' },
  ],
} as const;
