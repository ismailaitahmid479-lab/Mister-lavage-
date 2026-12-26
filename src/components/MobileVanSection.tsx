import { useState } from 'react';
import {
  BRAND_ASSETS,
  BRAND_INFO,
  COMPLEMENTARY_SERVICES,
  buildWhatsAppUrl,
} from '../data/misterLavageData';

export function MobileVanSection() {
  const [vanEquippedError, setVanEquippedError] = useState(false);
  const [mascotError, setMascotError] = useState(false);

  const proWhatsAppHref = buildWhatsAppUrl(
    'Bonjour Mister Lavage, je souhaite des informations sur vos autres prestations (canapé, tapis, maison, bureau ou vitres) à Rouen.'
  );

  return (
    <section className="bg-[#F4F7FB] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-white sm:min-h-[380px]">
              {!vanEquippedError ? (
                <img
                  src={BRAND_ASSETS.vanEquipped}
                  alt="Camionnette atelier Mister Lavage portes ouvertes avec aspirateur eau et poussière, injecteur-extracteur et produits professionnels"
                  referrerPolicy="no-referrer"
                  onError={() => setVanEquippedError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#061B3A] p-8 text-center text-white">
                  <p className="font-display text-2xl font-bold">Atelier mobile équipé</p>
                  <p className="mt-2 text-sm text-slate-300">{BRAND_INFO.phoneDisplay}</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-sm font-medium text-[#0066CC]">Unité mobile &amp; multi-services</p>
            <h2 className="mt-2 text-[clamp(1.65rem,2.6vw,2.25rem)] leading-tight font-bold tracking-tight text-[#061B3A]">
              Un véhicule atelier complet devant votre porte
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              En plus du nettoyage automobile à domicile, Mister Lavage intervient à Rouen avec le
              même équipement professionnel pour l’entretien de vos textiles, logements et locaux.
            </p>

            <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              {COMPLEMENTARY_SERVICES.map((service) => (
                <div key={service.index} className="py-3.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xs font-semibold text-[#0066CC] tabular-nums">
                      {service.index}.
                    </span>
                    <h3 className="text-sm font-semibold text-[#061B3A]">{service.title}</h3>
                  </div>
                  <p className="mt-1 pl-6 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-4">
              {!mascotError && (
                <img
                  src={BRAND_ASSETS.mascotServices}
                  alt="Illustration Mister Lavage Nettoyage Professionnel et Services"
                  referrerPolicy="no-referrer"
                  onError={() => setMascotError(true)}
                  className="h-16 w-16 shrink-0 rounded-lg border border-slate-200 bg-white object-contain p-1"
                />
              )}
              <a
                href={proWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#0066CC] underline-offset-4 transition-colors hover:text-[#0052A3] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC]"
              >
                Demander un tarif canapé, maison ou bureau →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
