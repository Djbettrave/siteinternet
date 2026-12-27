import { BUSINESS_ADDRESS, CONTACT_INFO } from '@/data/contact'

export default function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://www.inphenix-system.fr/#organization',
    name: 'Inphenix System',
    url: 'https://www.inphenix-system.fr',
    logo: 'https://www.inphenix-system.fr/logo.png',
    description: 'Bureau d\'étude spécialisé en impression 3D et développement électronique. Prototypage rapide, scan 3D, modélisation pour tous secteurs.',
    address: BUSINESS_ADDRESS,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: CONTACT_INFO.email,
      availableLanguage: ['French'],
    },
    areaServed: {
      '@type': 'Country',
      name: 'France',
    },
    knowsAbout: [
      'Impression 3D',
      'FDM',
      'SLA',
      'Prototypage rapide',
      'Électronique',
      'Modélisation 3D',
      'Scan 3D',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services Inphenix System',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            provider: { '@id': 'https://www.inphenix-system.fr/#organization' },
            name: 'Impression 3D FDM',
            description: 'Impression 3D par dépôt de filament fondu pour pièces résistantes et fonctionnelles.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            provider: { '@id': 'https://www.inphenix-system.fr/#organization' },
            name: 'Impression 3D Résine',
            description: 'Impression 3D haute précision pour détails fins et surfaces lisses.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            provider: { '@id': 'https://www.inphenix-system.fr/#organization' },
            name: 'Développement Électronique',
            description: 'Conception et fabrication de solutions électroniques sur mesure.',
          },
        },
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
