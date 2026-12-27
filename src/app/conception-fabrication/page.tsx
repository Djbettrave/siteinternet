import type { Metadata } from 'next'
import ServiceNavigationPage from '@/components/services/ServiceNavigationPage'

export const metadata: Metadata = {
  title: 'Conception & fabrication sur mesure à Paris',
  description: 'Scan 3D, modélisation 3D, découpe laser et prototypage sur mesure à Paris et en Île-de-France. Inphenix System accompagne vos projets de la conception à la fabrication.',
  alternates: { canonical: 'https://www.inphenix-system.fr/conception-fabrication' },
}

const cards = [
  { name: 'Scan 3D', href: '/services/scan-3d',
    alt: 'Sculpture de serpent et sa reproduction miniature après scan 3D',
    image: {
      src: '/images/projects/completed/scan-3d-sculpture-serpent-miniature-resine.jpeg',
      background: '#e5e3e5',
      frame: 'inset-0',
      position: 'object-[22%_62%] md:object-center',
    },
  },
  { name: 'Modélisation 3D', href: '/services/modelisation-3d',
    alt: 'Rendu transparent d’un sac modélisé en 3D',
    image: {
      src: '/images/services/modelisation-3d/modelisation-sac-reference-modele-3d.jpeg',
      background: 'linear-gradient(#080607 28%, #1d3341 45%, #517585 55%, #8eb6c1 75%, #98c1c9)',
      frame: 'top-0 left-1/2 -translate-x-1/2 h-[96%] aspect-[24/25] [mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent)]',
      position: 'object-left',
    },
  },
  { name: 'Découpe laser',
    alt: 'Illustration d’une plaque de bois découpée au laser et gravée du logo Inphenix System',
    image: {
      src: '/images/services/decoupe-laser/plaque-bois-gravure-inphenix-system.webp',
      background: 'linear-gradient(#c4c4c4,#bababa)',
      frame: 'top-[44%] md:top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[114%] md:w-full aspect-video [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] md:[mask-image:none]',
      position: 'object-center',
    },
  },
  { name: 'Prototypage', href: '/services/prototypage',
    alt: 'Prototype de mécanisme à roulette pour une PLV',
    image: {
      src: '/images/services/prototypage/prototype-mecanisme-roulette-plv.jpeg',
      background: 'linear-gradient(#cecbd2,#c9c6cc 48%,#e0dce1 55%,#ebe6ec)',
      frame: 'top-0 left-1/2 -translate-x-1/2 h-full aspect-[4/3] md:[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]',
      position: 'object-center',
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
