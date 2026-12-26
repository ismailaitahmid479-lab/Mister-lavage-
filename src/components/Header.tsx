import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND_ASSETS, BRAND_INFO } from '../data/misterLavageData';

const NAV_LINKS = [
  { href: '#prestations', label: 'Prestations' },
  { href: '#videos', label: 'Vidéos' },
  { href: '#tarifs', label: 'Tarifs' },
  { href: '#zone', label: 'Zone Rouen' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single brand element */}
        <a
          href="#accueil"
          className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066CC]"
          aria-label={`${BRAND_INFO.name} — Retour en haut`}
        >
          <img
            src={BRAND_ASSETS.logoAuto}
            alt="Mister Lavage"
            referrerPolicy="no-referrer"
            className="h-10 w-auto object-contain sm:h-11"
          />
        </a>

        {/* Zone 2: 4 single-line text nav links */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-[#061B3A] hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066CC]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#reserver"
            className="hidden shrink-0 items-center justify-center rounded-lg bg-[#0066CC] px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#0052A3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC] sm:inline-flex"
          >
            Réserver
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#061B3A] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navigation mobile"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-slate-100">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-[#061B3A] transition-colors hover:text-[#0066CC]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reserver"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-lg bg-[#0066CC] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0052A3]"
            >
              Réserver une intervention
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
