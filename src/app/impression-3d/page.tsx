import type { Metadata } from 'next'
import ServiceNavigationPage from '@/components/services/ServiceNavigationPage'

export const metadata: Metadata = {
  title: 'Impression 3D à Suresnes, près de Paris | FDM et résine',
  description: 'Comparez les matériaux et procédés d’impression 3D à Suresnes, près de Paris. FDM, résine, métal et grand format sur devis. Demandes express étudiées sur fichier.',
  alternates: { canonical: 'https://www.inphenix-system.fr/impression-3d' },
}

const cards = [
  {
    name: 'Impression 3D FDM',
    href: '/services/impression-3d/fdm',
    alt: 'Maquette de maison avec escalier extérieur imprimée en 3D par dépôt de filament',
    image: {
      src: '/images/secteurs/architecture/architecture-hero-escalier.jpg',
      background: 'linear-gradient(#bcb2ac 38%, #d2c7bf 43%, #e0d7d1 90%)',
      frame: 'top-0 left-1/2 -translate-x-1/2 h-[87%] md:h-full aspect-[11/6] [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]',
      position: 'object-center [mask-image:linear-gradient(to_bottom,black_94%,transparent)]',
      tone: 'saturate-[.65]',
    },
  },
  {
    name: 'Impression 3D Résine',
    href: '/services/impression-3d/resine',
    alt: 'Deux prototypes de flacons Cartier en résine avec motifs en relief',
    image: {
      src: '/images/services/impression-resine/prototypes-flacons-cartier-resine-cadre-equilibre.jpeg',
      background: 'linear-gradient(#c5b09b, #cebba9 24%, #cdb9a5 44%, #b59f89 50%, #e1d1c2 54%, #dbcbbb 62%, #efe5dc 77%)',
      frame: '-top-[3%] left-1/2 -translate-x-1/2 h-[94%] aspect-[1050/1448] [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]',
      position: 'object-center [mask-image:linear-gradient(to_bottom,black_94%,transparent)]',
      tone: 'saturate-[.22] brightness-[1.035]',
    },
  },
  {
    name: 'Impression 3D Métal',
    href: '/services/impression-3d/metal',
    alt: 'Pièce mécanique en métal imprimée en 3D sur fond clair',
    image: {
      src: '/images/services/impression-metal/piece-mecanique-impression-3d-metal.webp',
      background: 'linear-gradient(#d0cacb, #d7d0d1 32%, #d8d2d3 85%)',
      frame: 'top-0 left-1/2 -translate-x-1/2 h-[89%] md:h-[93%] aspect-[5/4] [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]',
      position: 'object-center [mask-image:linear-gradient(to_bottom,black_94%,transparent)]',
      tone: 'saturate-[.65] sepia-[.075]',
    },
  },
  {
    name: 'Impression 3D Grand Format',
    href: '/services/impression-3d/grand-format',
    alt: 'Cheval Guerlain imprimé en 3D en grand format sur son socle',
    image: {
      src: '/images/projects/completed/cheval-guerlain-impression-3d-grand-format.webp',
      background: 'linear-gradient(#858385, #a5a2a7 20%, #a6a4a9 58%, #bcbac0 61%, #d5d3da 87%)',
      frame: 'top-0 left-1/2 -translate-x-1/2 h-[94%] aspect-[3/4] [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]',
      position: 'object-center [mask-image:linear-gradient(to_bottom,black_94%,transparent)]',
      tone: 'saturate-[.55] sepia-[.085] brightness-[1.03]',
    },
  },
  {
    name: 'Impression 3D en série',
    href: '/services/impression-3d/en-serie',
    alt: 'Rangées de pièces octogonales noires imprimées en 3D en série',
    image: {
      src: '/images/services/impression-serie/pieces-octogonales-noires-impression-3d-serie.webp',
      background: '#363638',
      frame: 'inset-0',
      position: 'object-[50%_33%]',
      tone: 'brightness-[1.16] saturate-[.65]',
    },
  },
]

const comparison = [
  { technology: 'FDM', material: 'PLA', precision: 'Bonne', resistance: 'Moyenne', flexibility: 'Faible', finish: 'Bonne', cost: '€', applications: 'Maquettes, prototypes visuels, décoration' },
  { technology: 'FDM', material: 'PETG', precision: 'Bonne', resistance: 'Bonne', flexibility: 'Modérée', finish: 'Bonne', cost: '€', applications: 'Pièces fonctionnelles, boîtiers, supports' },
  { technology: 'FDM', material: 'ABS', precision: 'Bonne', resistance: 'Bonne', flexibility: 'Faible', finish: 'Bonne', cost: '€€', applications: 'Boîtiers, pièces techniques, prototypes fonctionnels' },
  { technology: 'FDM', material: 'TPU', precision: 'Bonne', resistance: 'Bonne aux déformations', flexibility: 'Très élevée', finish: 'Moyenne', cost: '€€', applications: 'Joints, protections, pièces souples' },
  { technology: 'Résine', material: 'Standard', precision: 'Excellente', resistance: 'Variable', flexibility: 'Faible', finish: 'Excellente', cost: '€€', applications: 'Pièces détaillées, prototypes esthétiques' },
  { technology: 'Résine', material: 'Flexible', precision: 'Élevée', resistance: 'Bonne aux déformations', flexibility: 'Élevée', finish: 'Bonne', cost: '€€€', applications: 'Pièces souples, protections, joints et prototypes fonctionnels' },
  { technology: 'Métal', material: 'Métal', precision: 'Élevée', resistance: 'Très élevée selon alliage', flexibility: 'Faible', finish: 'Variable', cost: '€€€', applications: 'Pièces mécaniques, composants techniques' },
]

export default function Impression3DPage() {
  return (
    <ServiceNavigationPage
      title={'Impression 3D à Suresnes\nTechnologies et matériaux'}
      intro="Basé à Suresnes, Inphenix System accompagne vos projets d’impression 3D, du prototype à la production en série, à Paris, en Île-de-France et partout en France."
      cards={cards}
      afterCards={{
        centeredItalic: true,
        description: 'À partir d’un fichier 3D, d’un dessin ou d’un objet existant, nous choisissons la technique d’impression 3D adaptée à son usage : prototype, pièce décorative, maquette, petite série ou pièce fonctionnelle. Selon le projet, la pièce peut ensuite être poncée, peinte, assemblée ou intégrée à son environnement.',
      }}
      comparison={comparison}
      faqs={[
        {
          question: 'Une impression 3D express en 24 h est-elle possible près de Paris ?',
          answer: 'La faisabilité dépend de la taille de la pièce, du matériau, du nombre d’exemplaires et des finitions. Joignez le fichier 3D et précisez la date et l’heure souhaitées. L’atelier de Suresnes confirme le délai de fabrication après étude du fichier. Prévoyez aussi le temps de transport en cas de livraison.',
        },
        {
          question: 'Quel matériau choisir pour une pièce fonctionnelle ?',
          answer: 'Pour un boîtier, indiquez la température de service, les efforts sur les fixations et l’exposition au soleil. Pour une pièce souple en TPU, précisez la déformation attendue. Ces informations permettent de choisir la matière et l’orientation d’impression.',
        },
      ]}
      showCta
    />
  )
}
