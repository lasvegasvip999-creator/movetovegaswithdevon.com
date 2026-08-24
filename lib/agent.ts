/**
 * Central agent info. Update this one file and it propagates to the
 * nav, hero, personal-introduction section, and footer automatically.
 */
export const agent = {
  name: 'Devon Anderson',
  title: 'Real Estate Professional',
  brokerage: 'Keller Williams Marketplace Southwest',
  license: 'S.0205210',
  licenseState: 'Nevada',
  licenseAbbrev: 'NV',
  // Compact form used in the identity strip and footer: "NV Lic. S.0205210"
  licenseLine: 'NV Lic. S.0205210',
  phone: '702-601-1851',
  phoneHref: 'tel:+17026011851',
  email: 'devonjanderson@kw.com',
  emailHref: 'mailto:devonjanderson@kw.com',
  // Leave a value empty to hide that icon — SocialLinks only renders
  // platforms with a real URL, so nothing broken ever goes live.
  social: {
    instagram: 'https://www.instagram.com/devonnanderson',
    tiktok: 'https://www.tiktok.com/@devonjanderson',
  },
};
