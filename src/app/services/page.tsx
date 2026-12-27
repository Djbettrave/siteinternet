import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

const title = 'Prototypage, impression 3D et électronique à Suresnes'
const description = 'À Suresnes, près de Paris, Inphenix System réunit conception, impression 3D, électronique et motorisation pour vos prototypes et petites séries.'
const canonical = 'https://www.inphenix-system.fr/services'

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
    images: [{ url: '/images/services/prototypage/prototype-mecanisme-roulette-plv.jpeg', alt: 'Prototype de PLV avec roulette crantée et manivelle sur un socle blanc' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | Inphenix`,
    description,
    images: ['/images/services/prototypage/prototype-mecanisme-roulette-plv.jpeg'],
  },
  alternates: { canonical },
}

type ExpertiseService = {
  name: string
  href?: string
  wide?: boolean
}

type ExpertiseCategory = {
  number: string
  title: string
  titleLines?: string[]
  href: string
  image: { src: string; alt: string; position: string }
  services: ExpertiseService[]
}

const expertiseCategories: ExpertiseCategory[] = [
  {
    number: '01', title: 'Conception & fabrication', titleLines: ['Conception', '& fabrication'], href: '/conception-fabrication',
    image: {
      src: '/images/services/prototypage/prototype-mecanisme-roulette-plv.jpeg',
      alt: 'Prototype de PLV avec roulette crantée et manivelle sur un socle blanc',
      position: '50% 50%',
    },
    services: [
      { name: 'Scan 3D', href: '/services/scan-3d' },
      { name: 'Modélisation 3D', href: '/services/modelisation-3d' },
      { name: 'Prototypage', href: '/services/prototypage' },
      { name: 'Découpe laser' },
      { name: 'Impression UV', href: '/services/impression-uv' },
    ],
  },
  {
    number: '02', title: 'Impression 3D', href: '/impression-3d',
    image: {
      src: '/images/services/impression-serie/pieces-octogonales-noires-impression-3d-serie.webp',
      alt: 'Série de pièces octogonales noires imprimées en 3D et alignées sur une table',
      position: '50% 24%',
    },
    services: [
      { name: 'FDM', href: '/services/impression-3d/fdm' },
      { name: 'Résine', href: '/services/impression-3d/resine' },
      { name: 'Métal', href: '/services/impression-3d/metal' },
      { name: 'Grand format', href: '/services/impression-3d/grand-format' },
      { name: 'Impression en série', href: '/services/impression-3d/en-serie', wide: true },
    ],
  },
  {
    number: '03', title: 'Électronique & motorisation', titleLines: ['Électronique', '& motorisation'], href: '/services/electronique',
    image: {
      src: '/images/services/essai-motorisation-positions-arret.webp',
      alt: 'Mécanisme de rotation sur un plateau gradué pour tester les positions d’arrêt',
      position: '50% 50%',
    },
    services: [
      { name: 'Électronique', href: '/services/electronique' },
      { name: 'Motorisation', href: '/services/electronique' },
      { name: 'LED', href: '/services/electronique' },
      { name: 'Capteurs', href: '/services/electronique' },
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      <section className="bg-white pb-12 pt-8 md:pb-24 md:pt-12">
        <div className="container-custom max-w-5xl">
          <header className="mb-6 text-center md:mb-10">
            <h1 className="text-3xl font-bold leading-tight text-secondary-900 md:text-4xl">Nos expertises</h1>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-secondary-600 md:text-lg">Notre atelier de Suresnes, près de Paris, réunit conception, impression 3D et électronique. Nous réalisons vos prototypes et petites séries, du premier dessin au montage des mécanismes.</p>
          </header>

          <div className="grid gap-6 md:grid-cols-3 md:gap-6">
            {expertiseCategories.map((category) => (
              <section key={category.title} className="overflow-hidden rounded-xl border border-secondary-200 bg-white transition-transform duration-200 hover:-translate-y-1">
                <Link href={category.href} className="group block touch-manipulation transition-opacity hover:opacity-80 active:opacity-70" aria-label={`Voir ${category.title}`}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary-50">
                    <Image
                      src={category.image.src}
                      alt={category.image.alt}
                      fill
                      sizes="(min-width: 1024px) 320px, (min-width: 768px) 31vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: category.image.position }}
                    />
                  </div>
                </Link>
                <div className="p-6 md:p-7">
                  <div className="flex min-h-[3.9rem] items-start justify-between gap-4">
                    <Link href={category.href} className="min-w-0 text-[clamp(1.05rem,4.4vw,1.5rem)] font-bold leading-[1.05] tracking-[-0.035em] text-secondary-900 transition-colors hover:text-primary-600 active:text-primary-600">
                      {category.titleLines ? category.titleLines.map((line) => <span key={line} className="block">{line}</span>) : category.title}
                    </Link>
                    <span className="shrink-0 font-mono text-sm text-primary-700">{category.number}</span>
                  </div>
                  <div className="mt-5 h-px w-full bg-secondary-400" />
                  <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm leading-5">
                  {category.services.map((service) => service.href ? (
                    <Link key={service.name} href={service.href} className={`flex min-h-11 items-center border-b border-secondary-100 px-1 text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-600 focus-visible:bg-primary-50 focus-visible:outline-none active:rounded-sm active:bg-primary-50 active:text-primary-600 ${service.wide ? 'col-span-2' : ''}`}>
                      {service.name}
                    </Link>
                  ) : (
                    <span key={service.name} className="flex min-h-11 items-center border-b border-secondary-100 px-1 text-secondary-500">{service.name}</span>
                  ))}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-600 py-20 md:py-24">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">Vous ne savez pas par où commencer ?</h2>
            <p className="mb-8 text-xl text-primary-100">Décrivez-nous votre projet. Nous vous orienterons vers les services adaptés à vos besoins.</p>
            <Link href="/contact" className="inline-block rounded-lg bg-white px-8 py-4 text-lg font-semibold text-primary-600 transition-colors hover:bg-primary-50">Contactez-nous</Link>
          </div>
        </div>
      </section>
    </>
  )
}
