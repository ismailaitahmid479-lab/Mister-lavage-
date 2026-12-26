import { Building2, Check, User } from 'lucide-react';
import {
  PRO_OFFERS,
  SERVICE_OPTIONS,
  SERVICE_PACKAGES,
  VEHICLE_SIZES,
  type VehicleSizeId,
} from '../data/misterLavageData';

export type ClientType = 'particulier' | 'pro';

interface ServicesSectionProps {
  clientType: ClientType;
  onClientTypeChange: (type: ClientType) => void;
  selectedSize: VehicleSizeId;
  onSizeChange: (size: VehicleSizeId) => void;
  selectedPackageId: string;
  selectedOptions: string[];
  onSelectPackage: (packageId: string) => void;
  onToggleOption: (optionId: string) => void;
}

export function ServicesSection({
  clientType,
  onClientTypeChange,
  selectedSize,
  onSizeChange,
  selectedPackageId,
  selectedOptions,
  onSelectPackage,
  onToggleOption,
}: ServicesSectionProps) {
  const currentSize = VEHICLE_SIZES.find((size) => size.id === selectedSize) ?? VEHICLE_SIZES[0];

  const handleChooseFormula = (packageId: string) => {
    onClientTypeChange('particulier');
    onSelectPackage(packageId);
    const el = document.getElementById('reserver');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestProQuote = () => {
    onClientTypeChange('pro');
    const el = document.getElementById('reserver');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="tarifs" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0066CC]">Formules &amp; tarifs indicatifs</p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-[#061B3A]">
              {clientType === 'particulier'
                ? 'Une formule claire selon votre véhicule'
                : 'Des solutions dédiées aux professionnels à Rouen'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {clientType === 'particulier'
                ? 'Les tarifs affichés comprennent le déplacement dans Rouen et la métropole proche. Un devis définitif est confirmé avant chaque intervention selon l’état réel du véhicule.'
                : 'Garages, revendeurs VO, VTC, artisans ou flottes d’entreprise : nous intervenons directement sur votre parc avec facturation adaptée.'}
            </p>
          </div>

          {/* Particuliers / Professionnels segmented toggle */}
          <div
            role="tablist"
            aria-label="Type de clientèle"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-[#F4F7FB] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={clientType === 'particulier'}
              onClick={() => onClientTypeChange('particulier')}
              className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC] sm:text-sm ${
                clientType === 'particulier'
                  ? 'bg-[#061B3A] text-white'
                  : 'text-slate-600 hover:bg-white/70 hover:text-[#061B3A]'
              }`}
            >
              <User className="h-4 w-4" aria-hidden="true" />
              Particuliers
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={clientType === 'pro'}
              onClick={() => onClientTypeChange('pro')}
              className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC] sm:text-sm ${
                clientType === 'pro'
                  ? 'bg-[#061B3A] text-white'
                  : 'text-slate-600 hover:bg-white/70 hover:text-[#061B3A]'
              }`}
            >
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Professionnels &amp; Flottes
            </button>
          </div>
        </div>

        {clientType === 'particulier' ? (
          <>
            {/* Vehicle size switcher */}
            <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="group"
                aria-label="Sélection du type de véhicule"
                className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-[#F4F7FB] p-1"
              >
                {VEHICLE_SIZES.map((size) => {
                  const isActive = size.id === selectedSize;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => onSizeChange(size.id)}
                      aria-pressed={isActive}
                      className={`min-h-[40px] shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC] sm:text-sm ${
                        isActive
                          ? 'bg-[#0066CC] text-white'
                          : 'text-slate-600 hover:bg-white/70 hover:text-[#061B3A]'
                      }`}
                    >
                      {size.label}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-slate-500">
                Exemples {currentSize.label.toLowerCase()} : {currentSize.examples}
              </p>
            </div>

            {/* Formulas Grid */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {SERVICE_PACKAGES.map((pkg) => {
                const isSelected = pkg.id === selectedPackageId;
                const price = pkg.prices[selectedSize];
                const duration = pkg.duration[selectedSize];

                return (
                  <article
                    key={pkg.id}
                    className={`flex flex-col rounded-xl border p-6 transition-colors duration-150 sm:p-7 ${
                      pkg.recommended
                        ? 'border-[#0066CC] bg-[#F4F7FB]/70'
                        : isSelected
                          ? 'border-[#061B3A] bg-white'
                          : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#0066CC] tabular-nums">
                        {pkg.index}. {pkg.recommended ? 'La plus demandée' : currentSize.label}
                      </span>
                      <span className="text-slate-500 tabular-nums">{duration}</span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-[#061B3A]">{pkg.name}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{pkg.tagline}</p>

                    <div className="mt-5 flex items-baseline gap-1.5 border-y border-slate-200 py-4">
                      <span className="text-xs font-medium text-slate-500">À partir de</span>
                      <span className="font-display text-4xl font-bold tracking-tight text-[#061B3A] tabular-nums">
                        {price} €
                      </span>
                    </div>

                    <ul className="mt-5 flex-1 space-y-3 text-sm text-slate-700">
                      {pkg.includes.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0066CC]"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 text-xs text-slate-500">
                      Idéal pour : <span className="text-slate-700">{pkg.idealFor}</span>
                    </p>

                    <button
                      type="button"
                      onClick={() => handleChooseFormula(pkg.id)}
                      className={`mt-6 inline-flex min-h-[46px] w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC] ${
                        pkg.recommended || isSelected
                          ? 'bg-[#0066CC] text-white hover:bg-[#0052A3]'
                          : 'bg-[#061B3A] text-white hover:bg-[#0F294A]'
                      }`}
                    >
                      {isSelected ? 'Formule sélectionnée — Réserver' : 'Choisir cette formule'}
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Add-on Options */}
            <div className="mt-14 border-t border-slate-200 pt-10">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#061B3A]">Options ciblées à la carte</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Cliquez sur une option pour l’ajouter directement à votre estimation ci-dessous.
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {selectedOptions.length}{' '}
                  {selectedOptions.length > 1 ? 'options ajoutées' : 'option ajoutée'}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICE_OPTIONS.map((option) => {
                  const checked = selectedOptions.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onToggleOption(option.id)}
                      aria-pressed={checked}
                      className={`group flex w-full items-start justify-between gap-4 border-b py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC] ${
                        checked ? 'border-[#0066CC]' : 'border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                              checked
                                ? 'border-[#0066CC] bg-[#0066CC] text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                          </span>
                          <span className="text-sm font-semibold text-[#061B3A]">{option.name}</span>
                        </div>
                        <p className="mt-1.5 pl-6 text-xs leading-relaxed text-slate-600">
                          {option.description}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-[#0066CC] tabular-nums">
                        +{option.price} €
                        {option.priceUnit ? (
                          <span className="block text-right text-[11px] font-normal text-slate-500">
                            {option.priceUnit}
                          </span>
                        ) : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <div className="mt-8 border-t border-slate-200 pt-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PRO_OFFERS.map((offer) => (
                <article
                  key={offer.id}
                  className="flex flex-col rounded-xl border border-slate-200 bg-[#F4F7FB]/60 p-6 sm:p-7"
                >
                  <p className="text-xs font-semibold text-[#0066CC] tabular-nums">
                    {offer.index}. Offre entreprise
                  </p>
                  <h3 className="mt-3 text-xl font-bold text-[#061B3A]">{offer.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{offer.subtitle}</p>

                  <ul className="mt-5 flex-1 space-y-3 border-t border-slate-200 pt-5 text-sm text-slate-700">
                    {offer.details.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0066CC]"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 border-t border-slate-200 pt-4 text-sm font-semibold text-[#061B3A] tabular-nums">
                    {offer.pricingNote}
                  </p>

                  <button
                    type="button"
                    onClick={handleRequestProQuote}
                    className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#061B3A] px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0066CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC]"
                  >
                    Demander un devis pro
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
