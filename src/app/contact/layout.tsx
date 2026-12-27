import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact et devis impression 3D à Suresnes (92)',
  description: 'Contactez l’atelier Inphenix System à Suresnes, près de Paris. Envoyez votre fichier 3D ou décrivez votre projet pour obtenir un devis sur mesure.',
  alternates: {
    canonical: 'https://www.inphenix-system.fr/contact',
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
