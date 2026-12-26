import { ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import {
  BRAND_ASSETS,
  BRAND_INFO,
  FAQ_ITEMS,
  buildWhatsAppUrl,
} from '../data/misterLavageData';

export function FaqAndFooter() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const directWhatsApp = buildWhatsAppUrl(
    'Bonjour Mister Lavage, je souhaite prendre rendez-vous pour un nettoyage voiture à domicile à Rouen.'
  );

  return (
    <>
      <section id="faq" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0066CC]">Questions fréquentes</p>
            <h2 className="mt-2 text-[clamp(1.65rem,2.8vw,2.25rem)] leading-tight font-bold tracking-tight text-[#061B3A]">
              Tout savoir avant notre passage à domicile
            </h2>
          </div>

          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#0066CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC]"
                  >
                    <span className="font-display text-base font-semibold text-[#061B3A] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#0066CC]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-[#F4F7FB] pb-20 sm:pb-0">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <img
                src={BRAND_ASSETS.logoPro}
                alt="Mister Lavage — Nettoyage Professionnel"
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain"
              />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
                Nettoyage automobile à domicile et entretien professionnel pour particuliers et
                entreprises à Rouen et dans toute la Seine-Maritime.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold text-[#061B3A]">Navigation</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li>
                  <a href="#prestations" className="transition-colors hover:text-[#0066CC]">
                    Notre méthode
                  </a>
                </li>
                <li>
                  <a href="#tarifs" className="transition-colors hover:text-[#0066CC]">
                    Formules &amp; tarifs
                  </a>
                </li>
                <li>
                  <a href="#videos" className="transition-colors hover:text-[#0066CC]">
                    Vidéos avant / après
                  </a>
                </li>
                <li>
                  <a href="#zone" className="transition-colors hover:text-[#0066CC]">
                    Zone Rouen
                  </a>
                </li>
                <li>
                  <a href="#reserver" className="transition-colors hover:text-[#0066CC]">
                    Réserver un créneau
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-sm font-semibold text-[#061B3A]">Contact direct</h3>
              <div className="mt-3 space-y-2 text-sm text-slate-600">
                <p>
                  <a
                    href={`tel:+${BRAND_INFO.whatsappNumber}`}
                    className="font-semibold text-[#061B3A] tabular-nums transition-colors hover:text-[#0066CC]"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={directWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0066CC] underline-offset-4 hover:underline"
                  >
                    Écrire sur WhatsApp
                  </a>
                </p>
                <p>{BRAND_INFO.city} ({BRAND_INFO.region})</p>
                <p>{BRAND_INFO.hours}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 {BRAND_INFO.name}. Tous droits réservés.</p>
            <p>Particuliers &amp; professionnels · Facturation disponible · Rouen et alentours.</p>
          </div>
        </div>
      </footer>

      {/* Compact mobile-only bottom contact bar (total sticky height well under 15% of viewport) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2 backdrop-blur-sm sm:hidden">
        <div className="grid grid-cols-2 gap-2">
          <a
            href={`tel:+${BRAND_INFO.whatsappNumber}`}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold whitespace-nowrap text-[#061B3A]"
          >
            <Phone className="h-4 w-4 text-[#0066CC]" aria-hidden="true" />
            Appeler
          </a>
          <a
            href={directWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#16A34A] px-3 text-xs font-semibold whitespace-nowrap text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
