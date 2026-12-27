export const CONTACT_INFO = {
  phone: '+33 6 95 35 18 78',
  phoneHref: 'tel:+33695351878',
  email: 'contact@inphenix-system.fr',
  emailHref: 'mailto:contact@inphenix-system.fr',
  address: '23 rue Édouard-Nieuport',
  city: '92150 Suresnes, France',
  devisUrl: 'https://impression3d.inphenix-system.fr',
} as const

export const BUSINESS_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: CONTACT_INFO.address,
  postalCode: '92150',
  addressLocality: 'Suresnes',
  addressRegion: 'Île-de-France',
  addressCountry: 'FR',
} as const
