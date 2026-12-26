import { Building2, Check, Copy, ExternalLink, MessageCircle, Phone, User } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import {
  BRAND_INFO,
  SERVICE_OPTIONS,
  SERVICE_PACKAGES,
  VEHICLE_SIZES,
  buildWhatsAppUrl,
  type VehicleSizeId,
} from '../data/misterLavageData';
import type { ClientType } from './ServicesSection';

interface BookingSectionProps {
  clientType: ClientType;
  onClientTypeChange: (type: ClientType) => void;
  selectedSize: VehicleSizeId;
  onSizeChange: (size: VehicleSizeId) => void;
  selectedPackageId: string;
  onSelectPackage: (packageId: string) => void;
  selectedOptions: string[];
  onToggleOption: (optionId: string) => void;
  city: string;
  onCityChange: (city: string) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  city?: string;
}

export function BookingSection({
  clientType,
  onClientTypeChange,
  selectedSize,
  onSizeChange,
  selectedPackageId,
  onSelectPackage,
  selectedOptions,
  onToggleOption,
  city,
  onCityChange,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [vehicleCount, setVehicleCount] = useState('3');
  const [phone, setPhone] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [slot, setSlot] = useState<'Matin' | 'Après-midi' | 'Flexible'>('Flexible');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activeSize = VEHICLE_SIZES.find((s) => s.id === selectedSize) ?? VEHICLE_SIZES[0];
  const activePackage =
    SERVICE_PACKAGES.find((p) => p.id === selectedPackageId) ?? SERVICE_PACKAGES[1];

  const activeOptionObjects = useMemo(
    () => SERVICE_OPTIONS.filter((opt) => selectedOptions.includes(opt.id)),
    [selectedOptions]
  );

  const basePrice = activePackage.prices[selectedSize];
  const optionsTotal = activeOptionObjects.reduce((sum, opt) => sum + opt.price, 0);
  const estimatedTotal = basePrice + optionsTotal;
  const durationLabel = activePackage.duration[selectedSize];

  const buildBookingMessage = () => {
    const lines = [
      'Bonjour Mister Lavage,',
      clientType === 'pro'
        ? 'Je souhaite un devis PROFESSIONNEL / FLOTTE à Rouen ou alentours :'
        : 'Je souhaite réserver / obtenir un devis pour un nettoyage à domicile :',
      '',
    ];

    if (clientType === 'pro') {
      lines.push(
        `• Entreprise : ${companyName.trim() || 'À préciser'}`,
        `• Nombre de véhicules estimé : ${vehicleCount}`,
        `• Formule de référence : ${activePackage.name}`
      );
    } else {
      lines.push(
        `• Formule : ${activePackage.name}`,
        `• Gabarit : ${activeSize.label}${vehicleModel.trim() ? ` (${vehicleModel.trim()})` : ''}`,
        activeOptionObjects.length > 0
          ? `• Options : ${activeOptionObjects.map((o) => o.name).join(', ')}`
          : '• Options : Aucune',
        `• Estimation indicative : ${estimatedTotal} €`
      );
    }

    lines.push(
      '',
      `• Contact : ${name.trim()}`,
      `• Téléphone : ${phone.trim()}`,
      `• Commune / Adresse : ${city.trim()}`,
      `• Souhait : ${preferredDate ? `${preferredDate} · ` : ''}${slot}`
    );

    if (notes.trim()) {
      lines.push(`• Précisions : ${notes.trim()}`);
    }

    lines.push('', 'Merci pour votre retour !');
    return lines.join('\n');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Veuillez indiquer votre nom ou prénom.';
    }

    const cleanedPhone = phone.replace(/[\s.-]/g, '');
    if (!/^(\+33|0)[1-9]\d{8}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Veuillez saisir un numéro français valide (ex. 06 12 34 56 78).';
    }

    if (city.trim().length < 2) {
      nextErrors.city = 'Veuillez indiquer votre commune (Rouen ou alentours).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const message = buildBookingMessage();
    setSubmittedMessage(message);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = submittedMessage ? buildWhatsAppUrl(submittedMessage) : '';

  return (
    <section id="reserver" className="bg-[#F4F7FB] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0066CC]">Devis &amp; réservation rapide</p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-[#061B3A]">
              Estimez votre lavage et envoyez la demande sur WhatsApp
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Aucun paiement en ligne demandé. Votre récapitulatif est prêt à être envoyé en un
              clic au{' '}
              <span className="font-semibold text-[#061B3A] tabular-nums">
                {BRAND_INFO.phoneDisplay}
              </span>
              .
            </p>
          </div>

          <div
            role="group"
            aria-label="Profil de la demande"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
          >
            <button
              type="button"
              onClick={() => onClientTypeChange('particulier')}
              aria-pressed={clientType === 'particulier'}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                clientType === 'particulier'
                  ? 'bg-[#061B3A] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              Particulier
            </button>
            <button
              type="button"
              onClick={() => onClientTypeChange('pro')}
              aria-pressed={clientType === 'pro'}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                clientType === 'pro'
                  ? 'bg-[#061B3A] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              Professionnel
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            {clientType === 'pro' ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-company"
                    className="block text-sm font-semibold text-[#061B3A]"
                  >
                    Société / Garage
                  </label>
                  <input
                    id="booking-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ex. Rouen Auto Services"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#061B3A] placeholder:text-slate-400 focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-count"
                    className="block text-sm font-semibold text-[#061B3A]"
                  >
                    Nombre de véhicules
                  </label>
                  <select
                    id="booking-count"
                    value={vehicleCount}
                    onChange={(e) => setVehicleCount(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#061B3A] focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
                  >
                    <option value="1 à 2 véhicules">1 à 2 véhicules</option>
                    <option value="3 à 5 véhicules">3 à 5 véhicules</option>
                    <option value="6 à 15 véhicules">6 à 15 véhicules</option>
                    <option value="Flotte régulière (15+)">Flotte régulière (15+)</option>
                  </select>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-size"
                      className="block text-sm font-semibold text-[#061B3A]"
                    >
                      Type de véhicule
                    </label>
                    <select
                      id="booking-size"
                      value={selectedSize}
                      onChange={(e) => onSizeChange(e.target.value as VehicleSizeId)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#061B3A] focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
                    >
                      {VEHICLE_SIZES.map((size) => (
                        <option key={size.id} value={size.id}>
                          {size.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-package"
                      className="block text-sm font-semibold text-[#061B3A]"
                    >
                      Formule souhaitée
                    </label>
                    <select
                      id="booking-package"
                      value={selectedPackageId}
                      onChange={(e) => onSelectPackage(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#061B3A] focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
                    >
                      {SERVICE_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} ({pkg.prices[selectedSize]} €)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Compact option toggles */}
                <fieldset className="mt-5">
                  <legend className="text-sm font-semibold text-[#061B3A]">
                    Options complémentaires (facultatif)
                  </legend>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {SERVICE_OPTIONS.map((opt) => {
                      const checked = selectedOptions.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onToggleOption(opt.id)}
                          aria-pressed={checked}
                          className={`flex min-h-[42px] items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC] ${
                            checked
                              ? 'border-[#0066CC] bg-[#0066CC]/[0.06] font-semibold text-[#061B3A]'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <span className="truncate">{opt.name}</span>
                          <span className="shrink-0 font-semibold text-[#0066CC] tabular-nums">
                            +{opt.price} €
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </>
            )}

            <div className="mt-6 grid grid-cols-1 gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
              <div>
                <label htmlFor="booking-name" className="block text-sm font-semibold text-[#061B3A]">
                  Nom / Prénom <span className="text-[#0066CC]">*</span>
                </label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Ex. Thomas Dupont"
                  className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-white px-3.5 text-sm text-[#061B3A] placeholder:text-slate-400 focus:ring-2 focus:outline-none ${
                    errors.name
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 focus:border-[#0066CC] focus:ring-[#0066CC]/15'
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="booking-phone" className="block text-sm font-semibold text-[#061B3A]">
                  Téléphone <span className="text-[#0066CC]">*</span>
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="Ex. 06 12 34 56 78"
                  className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-white px-3.5 text-sm text-[#061B3A] tabular-nums placeholder:text-slate-400 focus:ring-2 focus:outline-none ${
                    errors.phone
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 focus:border-[#0066CC] focus:ring-[#0066CC]/15'
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="booking-city" className="block text-sm font-semibold text-[#061B3A]">
                  Commune d’intervention <span className="text-[#0066CC]">*</span>
                </label>
                <input
                  id="booking-city"
                  type="text"
                  value={city}
                  onChange={(e) => {
                    onCityChange(e.target.value);
                    if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
                  }}
                  placeholder="Ex. Rouen (76000), Bois-Guillaume..."
                  className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-white px-3.5 text-sm text-[#061B3A] placeholder:text-slate-400 focus:ring-2 focus:outline-none ${
                    errors.city
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 focus:border-[#0066CC] focus:ring-[#0066CC]/15'
                  }`}
                />
                {errors.city && <p className="mt-1 text-xs font-medium text-red-600">{errors.city}</p>}
              </div>

              <div>
                <label htmlFor="booking-model" className="block text-sm font-semibold text-[#061B3A]">
                  {clientType === 'pro' ? 'Types de véhicules' : 'Modèle du véhicule'}
                </label>
                <input
                  id="booking-model"
                  type="text"
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  placeholder={
                    clientType === 'pro'
                      ? 'Ex. Utilitaires, berlines VO...'
                      : 'Ex. Peugeot 308, Renault Clio...'
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#061B3A] placeholder:text-slate-400 focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="booking-date" className="block text-sm font-semibold text-[#061B3A]">
                  Date souhaitée
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#061B3A] focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#061B3A]">Créneau préféré</span>
                <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-lg border border-slate-200 bg-[#F4F7FB] p-1">
                  {(['Matin', 'Après-midi', 'Flexible'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSlot(option)}
                      aria-pressed={slot === option}
                      className={`min-h-[34px] rounded-md px-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                        slot === option
                          ? 'bg-white text-[#061B3A] shadow-xs'
                          : 'text-slate-600 hover:text-[#061B3A]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="booking-notes" className="block text-sm font-semibold text-[#061B3A]">
                Précisions (taches, poils d’animaux, accès parking…)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex. Sièges arrière tachés, chien, stationnement en cour privée..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#061B3A] placeholder:text-slate-400 focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0066CC] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0052A3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {clientType === 'pro'
                ? 'Préparer ma demande de devis pro'
                : 'Préparer ma demande WhatsApp'}
            </button>

            {submittedMessage && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5"
              >
                <div className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#061B3A]">
                      Votre récapitulatif est prêt à être envoyé
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Cliquez ci-dessous pour ouvrir WhatsApp avec votre message pré-rempli, ou
                      copiez-le pour l’envoyer par SMS.
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#15803D]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Envoyer sur WhatsApp
                      </a>

                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-[#061B3A] transition-colors hover:bg-slate-50"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                            Message copié
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            Copier le message
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </form>

          {/* Live Estimation Summary */}
          <aside className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 lg:sticky lg:top-24 lg:col-span-5">
            <p className="text-xs font-semibold text-[#0066CC]">
              {clientType === 'pro' ? 'Offre entreprise' : 'Récapitulatif indicatif'}
            </p>
            <h3 className="mt-1.5 text-xl font-bold text-[#061B3A]">
              {clientType === 'pro' ? 'Devis sur mesure flottes & pros' : activePackage.name}
            </h3>

            {clientType === 'pro' ? (
              <div className="mt-5 space-y-3 border-y border-slate-200 py-5 text-sm text-slate-600">
                <p>
                  Tarifs dégressifs selon le volume de véhicules et la fréquence d’intervention
                  (parc VO, VTC, utilitaires, artisans).
                </p>
                <p className="font-medium text-[#061B3A]">
                  Facturation professionnelle incluse à chaque passage ou mensuelle.
                </p>
              </div>
            ) : (
              <>
                <p className="mt-1 text-sm text-slate-600">
                  {activeSize.label}
                  <span aria-hidden="true" className="mx-2 text-slate-300">
                    ·
                  </span>
                  <span className="tabular-nums">Durée env. {durationLabel}</span>
                </p>

                <div className="mt-6 space-y-3 border-y border-slate-200 py-5 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-slate-600">Forfait de base</span>
                    <span className="font-semibold text-[#061B3A] tabular-nums">{basePrice} €</span>
                  </div>

                  {activeOptionObjects.map((opt) => (
                    <div key={opt.id} className="flex items-center justify-between gap-4">
                      <span className="text-slate-600">{opt.name}</span>
                      <span className="font-medium text-[#061B3A] tabular-nums">
                        +{opt.price} €
                      </span>
                    </div>
                  ))}

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-slate-600">Déplacement (secteur Rouen)</span>
                    <span className="font-medium text-[#0066CC]">Inclus</span>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <span className="text-sm font-semibold text-[#061B3A]">Estimation totale</span>
                  <span className="font-display text-3xl font-bold text-[#061B3A] tabular-nums">
                    {estimatedTotal} €
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  Tarif indicatif net. Ajustable selon l’état réel du véhicule et confirmé ensemble
                  avant l’intervention.
                </p>
              </>
            )}

            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="text-xs font-medium text-slate-500">
                Vous préférez appeler directement ?
              </p>
              <a
                href={`tel:+${BRAND_INFO.whatsappNumber}`}
                className="mt-2 inline-flex items-center gap-2 font-display text-xl font-bold text-[#061B3A] tabular-nums transition-colors hover:text-[#0066CC]"
              >
                <Phone className="h-5 w-5 text-[#0066CC]" aria-hidden="true" />
                {BRAND_INFO.phoneDisplay}
              </a>
              <p className="mt-1 text-xs text-slate-500">{BRAND_INFO.hours}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
