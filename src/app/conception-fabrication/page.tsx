import type { Metadata } from 'next'
import ServiceNavigationPage from '@/components/services/ServiceNavigationPage'

const title = 'Scan 3D, modélisation et prototypage près de Paris'
const description = 'Du scan 3D au prototype fonctionnel, notre atelier de Suresnes réalise vos pièces sur mesure en Île-de-France par impression 3D ou découpe laser.'
const canonical = 'https://www.inphenix-system.fr/conception-fabrication'

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Inphenix System',
    url: canonical,
    title: `${title} | Inphenix`,
    description,
    images: [{ url: '/images/projects/completed/scan-3d-sculpture-lion-reproduction-resine.jpeg', alt: 'Tête de lion sculptée et sa reproduction miniature en résine après scan 3D' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | Inphenix`,
    description,
    images: ['/images/projects/completed/scan-3d-sculpture-lion-reproduction-resine.jpeg'],
  },
  alternates: { canonical },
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
    alt: 'Rendu 3D d’un sac transparent à deux anses',
    image: {
      src: '/images/services/modelisation-3d/modelisation-3d-sac-transparent.webp',
      background: 'linear-gradient(#5c6775 4%, #64707e 21%, #798493 45%, #929eac 67%, #a3aeba 88%)',
      frame: 'top-[4%] left-1/2 -translate-x-1/2 h-[84%] aspect-video [mask-image:linear-gradient(to_right,transparent,black_16%,black_84%,transparent)]',
      position: 'object-center [mask-image:linear-gradient(to_bottom,black_94%,transparent)]',
      tone: 'saturate-[.06] contrast-[.85] brightness-[1.32] sepia-[.055]',
    },
  },
  { name: 'Découpe laser',
    alt: 'Illustration d’une plaque de bois gravée au laser avec le logo Inphenix System',
    image: {
      src: '/images/services/decoupe-laser/gravure-laser-bois-logo-inphenix.webp',
      background: 'linear-gradient(155deg,#d4d3d2,#c7c6c5 56%,#deddda)',
      frame: 'top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 h-[131%] md:h-[140%] aspect-video [mask-image:radial-gradient(ellipse_25%_43%_at_50%_49%,black_72%,transparent_119%)]',
      position: 'object-center [mask-image:linear-gradient(to_bottom,black_94%,transparent)]',
      tone: 'brightness-[1.06] saturate-[.72]',
    },
  },
  { name: 'Prototypage', href: '/services/prototypage',
    alt: 'Prototype de mécanisme à roulette et manivelle pour une PLV',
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
      intro="À Suresnes, près de Paris, nous partons d’un croquis, d’un fichier 3D ou d’une pièce existante pour concevoir et fabriquer votre prototype."
      cards={cards}
      afterCards={{
        spaceBelow: true,
        centeredItalic: true,
        description: 'Pour reproduire une pièce, nous relevons sa géométrie par scan 3D. Pour créer un mécanisme, nous modélisons les composants avant de fabriquer un premier exemplaire par impression 3D ou découpe laser. Ce prototype permet de vérifier les dimensions, les assemblages et le mouvement des pièces.',
      }}
    />
  )
}
