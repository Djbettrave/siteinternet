import Link from 'next/link'
import { CONTACT_INFO } from '@/data/contact'

const services = [
  { name: 'Impression 3D', href: '/impression-3d' },
  { name: 'Conception & fabrication', href: '/conception-fabrication' },
  { name: 'Impression UV sur objet', href: '/services/impression-uv' },
  { name: 'Électronique & Motorisation', href: '/services/electronique' },
]

const secteurs = [
  { name: 'Architecture', href: '/secteurs/architecture' },
  { name: 'Événementiel', href: '/secteurs/evenementiel' },
  { name: 'Luxe', href: '/secteurs/luxe' },
  { name: 'Retail & merchandising', href: '/secteurs/retail' },
  { name: 'Robotique', href: '/secteurs/robotique' },
  { name: 'Santé & médical', href: '/secteurs/medical' },
]

export default function Footer() {
  return (
    <footer className="bg-secondary-900 text-white">
      {/* Engagement Banner */}
      <div className="bg-primary-600">
        <div className="container-custom py-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            <Link href="/contact" className="flex items-center gap-2 hover:text-primary-100">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-semibold">Réponse sous 24 à 48 heures</span>
            </Link>
            <span className="hidden sm:block">•</span>
            <a href="https://impression3d.inphenix-system.fr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary-100">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-semibold">Devis gratuit en ligne</span>
            </a>
            <span className="hidden sm:block">•</span>
            <Link href="/contact" className="flex items-center gap-2 hover:text-primary-100">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <span className="font-semibold">Nous contacter</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-8 md:py-10">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <span className="text-2xl font-bold text-white">Inphenix</span>
              <span className="text-2xl font-light text-secondary-400">System</span>
            </Link>
            <p className="mb-4 whitespace-nowrap text-[13px] text-secondary-300 sm:text-sm lg:whitespace-normal">
              Bureau d'études spécialisé en<span className="lg:block"> impression 3D.</span>
            </p>
            <div className="flex items-center justify-center gap-5 md:flex-col md:items-start md:gap-4">
            <div className="order-2 flex items-center gap-2 text-primary-400 md:order-1">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-medium">Basé en France</span>
            </div>
            <div className="order-1 flex items-center gap-3 md:order-2">
              <a href="https://www.linkedin.com/company/inphenix-system/" target="_blank" rel="noopener noreferrer" className="text-secondary-300 hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/inphenixsystem/" target="_blank" rel="noopener noreferrer" className="text-secondary-300 hover:text-white transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm mb-3">Ce que nous proposons...</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
              {services.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className="block whitespace-nowrap text-[12.5px] font-normal leading-snug text-secondary-200 transition-colors hover:text-white md:text-sm">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Secteurs */}
          <div>
            <h3 className="font-semibold text-sm mb-3">Vous êtes dans...</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
              {secteurs.map((secteur) => (
                <li key={secteur.href}>
                  <Link href={secteur.href} className="block text-[12.5px] font-normal leading-snug text-secondary-200 transition-colors hover:text-white md:text-sm">
                    {secteur.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm mb-3">Contact</h3>
            <ul className="grid grid-cols-[auto_1fr] items-center gap-x-2 gap-y-2 text-xs text-secondary-200 md:text-sm lg:grid-cols-1 lg:items-start">
              <li className="order-2 justify-self-end lg:order-2 lg:justify-self-start">
                <Link href="/contact" className="inline-flex items-center gap-1.5 text-secondary-200 transition-colors hover:text-white">
                  <svg className="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>{CONTACT_INFO.email}</span>
                </Link>
              </li>
              <li className="order-1 flex items-center gap-1.5 whitespace-nowrap">
                <a href={CONTACT_INFO.phoneHref} aria-label={`Appeler Inphenix System au ${CONTACT_INFO.phone}`} className="inline-flex items-center gap-1.5 text-secondary-200 transition-colors hover:text-white">
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li className="order-3 col-span-2 flex items-center gap-1.5 whitespace-nowrap text-secondary-200 lg:col-span-1">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{CONTACT_INFO.address} · {CONTACT_INFO.city}</span>
              </li>
            </ul>
            <div className="mt-4 space-y-2">
              <Link href="/contact" className="btn-outline border-secondary-600 text-white hover:bg-secondary-800 w-full text-center block text-sm py-2">
                Contact
              </Link>
              <a
                href="https://impression3d.inphenix-system.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full text-center flex items-center justify-center gap-2 text-sm py-2"
              >
                Devis instantané
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-800">
        <div className="container-custom py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-secondary-500 text-sm">
              © 2022 Inphenix System. Tous droits réservés.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/mentions-legales" className="text-secondary-500 hover:text-white text-sm transition-colors">
                Mentions légales
              </Link>
              <Link href="/politique-confidentialite" className="text-secondary-500 hover:text-white text-sm transition-colors">
                Politique de confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
