import { BUSINESS_ADDRESS, CONTACT_INFO } from '@/data/contact'

export default function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://www.inphenix-system.fr/#localbusiness',
    name: 'Inphenix System',
    description: 'Bureau d\'étude spécialisé en impression 3D et développement électronique.',
    url: 'https://www.inphenix-system.fr',
    telephone: CONTACT_INFO.phoneHref.slice(4),
    parentOrganization: { '@id': 'https://www.inphenix-system.fr/#organization' },
    email: CONTACT_INFO.email,
    address: BUSINESS_ADDRESS,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Virement bancaire, Carte bancaire',
    areaServed: {
      '@type': 'Country',
      name: 'France',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
