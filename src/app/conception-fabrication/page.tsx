import type { Metadata } from 'next'
import ServiceNavigationPage from '@/components/services/ServiceNavigationPage'

export const metadata: Metadata = {
  title: 'Conception & fabrication sur mesure à Paris',
  description: 'Scan 3D, modélisation 3D, découpe laser et prototypage sur mesure à Paris et en Île-de-France. Inphenix System accompagne vos projets de la conception à la fabrication.',
  alternates: { canonical: 'https://www.inphenix-system.fr/conception-fabrication' },
}

const cards = [
  { name: 'Scan 3D', href: '/services/scan-3d',
    alt: 'Tête de lion sculptée et sa reproduction miniature en résine après scan 3D',
    image: {
      src: '/images/projects/completed/scan-3d-sculpture-lion-reproduction-resine.jpeg',
      background: 'linear-gradient(#d4d2d6, #d7d5da 34%, #cccbd0 58%, #e1dfe3 61%, #eceaee 83%)',
      frame: '-top-[3%] left-1/2 -translate-x-1/2 h-[95%] aspect-[983/1125] [mask-image:linear-gradient(to_right,transparent,black_9%,black_88%,transparent)]',
      position: 'object-center [mask-image:linear-gradient(to_bottom,black_94%,transparent)]',
      tone: 'saturate-[.68] sepia-[.075] brightness-[.98]',
    },
  },
  { name: 'Modélisation 3D', href: '/services/modelisation-3d',
    alt: 'Rendu transparent d’un sac modélisé en 3D',
    image: {
      src: '/images/services/modelisation-3d/sac-transparent-fond-gris.webp',
      background: 'linear-gradient(#5c6775 4%, #64707e 21%, #798493 45%, #929eac 67%, #a3aeba 88%)',
      frame: 'top-[4%] left-1/2 -translate-x-1/2 h-[84%] aspect-video [mask-image:linear-gradient(to_right,transparent,black_16%,black_84%,transparent)]',
      position: 'object-center [mask-image:linear-gradient(to_bottom,black_94%,transparent)]',
      tone: 'saturate-[.06] contrast-[.85] brightness-[1.32] sepia-[.055]',
    },
  },
  { name: 'Découpe laser',
    alt: 'Illustration d’une plaque de bois gravée du phénix au-dessus du nom Inphenix System',
    image: {
      src: '/images/services/decoupe-laser/plaque-phenix-plan-large.webp',
      background: 'linear-gradient(155deg,#d4d3d2,#c7c6c5 56%,#deddda)',
      frame: 'top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 h-[131%] md:h-[140%] aspect-video [mask-image:radial-gradient(ellipse_25%_43%_at_50%_49%,black_72%,transparent_119%)]',
      position: 'object-center [mask-image:linear-gradient(to_bottom,black_94%,transparent)]',
      tone: 'brightness-[1.06] saturate-[.72]',
    },
  },
  { name: 'Prototypage', href: '/services/prototypage',
    alt: 'Prototype de mécanisme à roulette pour une PLV',
    image: {
      src: '/images/services/prototypage/prototype-mecanisme-roulette-plv.jpeg',
      background: 'linear-gradient(#cbc8ce, #c3c1c6 41%, #e1dce1 45%, #e9e4ea 77%)',
      frame: 'top-0 left-1/2 -translate-x-1/2 h-[86%] aspect-[4/3] [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]',
      position: 'object-center [mask-image:linear-gradient(to_bottom,black_94%,transparent)]',
      tone: 'saturate-[.6] sepia-[.085]',
    },
  },
]

export default function ConceptionFabricationPage() {
  return (
    <ServiceNavigationPage
      title={'Nos expertises en\nconception & fabrication'}
      intro="À Paris et en Île-de-France, Inphenix System accompagne vos projets sur mesure : scan 3D, modélisation, découpe laser et prototypage. Votre projet, de l’idée à sa fabrication."
      cards={cards}
      afterCards={{
        spaceBelow: true,
        centeredItalic: true,
        description: 'Nos activités de conception et de fabrication couvrent des besoins très différents, depuis la création d’une pièce entièrement nouvelle jusqu’à la reproduction ou la modification d’un objet existant. Nous travaillons aussi bien sur des éléments techniques, des mécanismes et des assemblages que sur des formes plus complexes ou des réalisations créatives. Selon la nature du projet, nous pouvons réaliser une modélisation 3D, numériser une pièce, effectuer des découpes précises dans différents matériaux ou fabriquer un prototype destiné à tester une solution concrète. Chaque intervention tient compte des dimensions, des matériaux et de l’utilisation prévue.',
      }}
    />
  )
}
