import { MapPin, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ROUEN_COMMUNES, type RouenCommune } from '../data/misterLavageData';

interface RouenZoneSectionProps {
  selectedCity: string;
  onSelectCity: (cityLabel: string) => void;
}

export function RouenZoneSection({ selectedCity, onSelectCity }: RouenZoneSectionProps) {
  const [query, setQuery] = useState('');
  const [activeCommune, setActiveCommune] = useState<RouenCommune>(ROUEN_COMMUNES[0]);

  const filteredCommunes = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return ROUEN_COMMUNES;
    return ROUEN_COMMUNES.filter(
      (commune) =>
        commune.name.toLowerCase().includes(normalized) ||
        commune.postalCode.includes(normalized)
    );
  }, [query]);

  const handleChooseCommune = (commune: RouenCommune) => {
    setActiveCommune(commune);
    onSelectCity(`${commune.name} (${commune.postalCode})`);
  };

  const handleBookFromZone = () => {
    onSelectCity(`${activeCommune.name} (${activeCommune.postalCode})`);
    const el = document.getElementById('reserver');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="zone" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0066CC]">Zone d’intervention</p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-[#061B3A]">
              Rouen et toute la métropole rouennaise
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600">
            Déplacement inclus à Rouen et dans les communes voisines. Sélectionnez votre ville
            pour pré-remplir votre demande de rendez-vous.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Custom SVG sector map centered on Rouen with the Seine curve */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-xl border border-slate-200 bg-[#F4F7FB] p-4 sm:min-h-[420px] sm:p-6">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full"
                role="img"
                aria-label="Carte schématique de la zone d’intervention Mister Lavage autour de Rouen et de la Seine"
              >
                {/* Subtle street grid */}
                <g stroke="#CBD5E1" strokeWidth="0.3" opacity="0.6">
                  <line x1="0" y1="20" x2="100" y2="20" />
                  <line x1="0" y1="40" x2="100" y2="40" />
                  <line x1="0" y1="60" x2="100" y2="60" />
                  <line x1="0" y1="80" x2="100" y2="80" />
                  <line x1="20" y1="0" x2="20" y2="100" />
                  <line x1="40" y1="0" x2="40" y2="100" />
                  <line x1="60" y1="0" x2="60" y2="100" />
                  <line x1="80" y1="0" x2="80" y2="100" />
                </g>

                {/* Concentric radius rings */}
                <circle
                  cx="50"
                  cy="48"
                  r="42"
                  fill="#0066CC"
                  fillOpacity="0.03"
                  stroke="#94A3B8"
                  strokeDasharray="1.5 1.5"
                  strokeWidth="0.45"
                />
                <circle
                  cx="50"
                  cy="48"
                  r="27"
                  fill="#0066CC"
                  fillOpacity="0.05"
                  stroke="#0066CC"
                  strokeOpacity="0.4"
                  strokeWidth="0.45"
                />
                <circle
                  cx="50"
                  cy="48"
                  r="13"
                  fill="#0066CC"
                  fillOpacity="0.09"
                  stroke="#0066CC"
                  strokeOpacity="0.55"
                  strokeWidth="0.5"
                />

                {/* Seine river stylized curve */}
                <path
                  d="M -2 58 C 14 55, 22 46, 33 52 C 43 57, 46 47, 54 49 C 64 52, 62 66, 56 76 C 50 86, 62 93, 72 102"
                  fill="none"
                  stroke="#7DD3FC"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                <path
                  d="M -2 58 C 14 55, 22 46, 33 52 C 43 57, 46 47, 54 49 C 64 52, 62 66, 56 76 C 50 86, 62 93, 72 102"
                  fill="none"
                  stroke="#0066CC"
                  strokeWidth="0.4"
                  strokeOpacity="0.45"
                />

                {/* Distance labels */}
                <text x="50" y="33.5" textAnchor="middle" fill="#475569" fontSize="2.2" fontWeight="600">
                  Métropole · ~10 km
                </text>
                <text x="50" y="19.5" textAnchor="middle" fill="#475569" fontSize="2.1">
                  Secteur élargi · ~25 km
                </text>

                {/* Communes plotted */}
                {ROUEN_COMMUNES.map((commune) => {
                  const isActive = activeCommune.name === commune.name;
                  const isCentre = commune.zone === 'centre';
                  const isRightLabel = commune.x < 72;
                  const labelX = isRightLabel ? commune.x + 2.2 : commune.x - 2.2;
                  const anchor = isRightLabel ? 'start' : 'end';

                  return (
                    <g
                      key={commune.name}
                      onClick={() => handleChooseCommune(commune)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <circle
                          cx={commune.x}
                          cy={commune.y}
                          r="3.2"
                          fill="#0066CC"
                          fillOpacity="0.2"
                        />
                      )}
                      <circle
                        cx={commune.x}
                        cy={commune.y}
                        r={isCentre || isActive ? 1.8 : 1.25}
                        fill={
                          isActive
                            ? '#0066CC'
                            : isCentre
                              ? '#061B3A'
                              : commune.zone === 'metropole'
                                ? '#0F294A'
                                : '#64748B'
                        }
                      />
                      <text
                        x={labelX}
                        y={commune.y + 0.8}
                        textAnchor={anchor}
                        fontSize={isCentre || isActive ? 2.6 : 2.05}
                        fontWeight={isCentre || isActive ? 700 : 500}
                        fill={isActive ? '#0066CC' : '#061B3A'}
                      >
                        {commune.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Selected commune info bar */}
              <div className="mt-4 flex flex-col justify-between gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0066CC]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#061B3A]">
                      {activeCommune.name} ({activeCommune.postalCode})
                    </p>
                    <p className="text-xs text-slate-600 tabular-nums">
                      {activeCommune.distanceKm === 0
                        ? 'Centre de notre secteur'
                        : `Env. ${activeCommune.distanceKm} km de Rouen`}
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">
                        ·
                      </span>
                      <span className="font-medium text-[#0066CC]">
                        {activeCommune.travelFeeLabel}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBookFromZone}
                  className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-lg bg-[#061B3A] px-4 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0066CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC]"
                >
                  Réserver à {activeCommune.name}
                </button>
              </div>
            </div>
          </div>

          {/* Search & Commune list */}
          <div className="flex flex-col lg:col-span-5">
            <label htmlFor="commune-search" className="text-sm font-semibold text-[#061B3A]">
              Rechercher votre commune ou code postal
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="commune-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex. Mont-Saint-Aignan, 76130..."
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pr-4 pl-10 text-sm text-[#061B3A] placeholder:text-slate-400 focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
              />
            </div>

            <div className="mt-4 max-h-[310px] divide-y divide-slate-100 overflow-y-auto border-y border-slate-200">
              {filteredCommunes.length > 0 ? (
                filteredCommunes.map((commune) => {
                  const isActive =
                    activeCommune.name === commune.name ||
                    selectedCity.startsWith(commune.name);
                  return (
                    <button
                      key={commune.name}
                      type="button"
                      onClick={() => handleChooseCommune(commune)}
                      className={`flex w-full items-center justify-between gap-3 px-2 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0066CC] ${
                        isActive ? 'bg-[#F4F7FB]' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#061B3A]">{commune.name}</p>
                        <p className="text-xs text-slate-500 tabular-nums">{commune.postalCode}</p>
                      </div>
                      <span
                        className={`shrink-0 text-xs font-medium ${
                          commune.zone === 'elargie' ? 'text-slate-600' : 'text-[#0066CC]'
                        }`}
                      >
                        {commune.travelFeeLabel}
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="py-6 text-center text-sm text-slate-600">
                  <p>Commune hors liste ? Nous intervenons aussi dans toute la Seine-Maritime.</p>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCity(query.trim());
                      const el = document.getElementById('reserver');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="mt-2 text-sm font-semibold text-[#0066CC] underline underline-offset-4"
                  >
                    Indiquer « {query.trim()} » dans le devis
                  </button>
                </div>
              )}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Vous êtes situé à plus de 25 km de Rouen ? Indiquez votre adresse dans le formulaire
              ci-dessous pour connaître immédiatement nos disponibilités.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
