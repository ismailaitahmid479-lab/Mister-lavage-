import {
  ArrowRight,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useRef, useState } from 'react';
import {
  BRAND_ASSETS,
  BRAND_INFO,
  PROCESS_STEPS,
  REAL_VIDEOS,
  buildWhatsAppUrl,
} from '../data/misterLavageData';

const COMMITMENTS = [
  {
    index: '01',
    title: 'Directement à domicile',
    detail: 'Maison, cour, parking ou lieu de travail',
  },
  {
    index: '02',
    title: 'Matériel professionnel',
    detail: 'Injection-extraction, vapeur et brossage doux',
  },
  {
    index: '03',
    title: 'Particuliers & pros',
    detail: 'Citadine, SUV, utilitaire, VTC et flotte',
  },
  {
    index: '04',
    title: 'Devis clair et rapide',
    detail: `Réponse directe au ${BRAND_INFO.phoneDisplay}`,
  },
];

// Default hero background video: orange-gloves spray & vacuum decontamination (user's chosen banner clip)
const HERO_VIDEOS = [
  {
    id: 'tapis-decontamination',
    label: 'Aspiration & tapis',
    src: REAL_VIDEOS[3].src,
  },
  {
    id: 'moquette-beige',
    label: 'Injection-extraction',
    src: REAL_VIDEOS[1].src,
  },
  {
    id: 'poils-animaux',
    label: 'Poils d’animaux',
    src: REAL_VIDEOS[2].src,
  },
  {
    id: 'promo-rouen',
    label: 'Présentation Rouen',
    src: REAL_VIDEOS[0].src,
  },
];

export function HeroSection() {
  const [heroVideoId, setHeroVideoId] = useState<string>(HERO_VIDEOS[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [bannerError, setBannerError] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeHeroVideo = HERO_VIDEOS.find((v) => v.id === heroVideoId) ?? HERO_VIDEOS[0];

  const quickWhatsAppHref = buildWhatsAppUrl(
    'Bonjour Mister Lavage, je souhaite un devis gratuit pour un nettoyage automobile à domicile à Rouen / alentours.'
  );

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleSelectHeroVideo = (id: string) => {
    setHeroVideoId(id);
    setIsPlaying(true);
    window.setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }
    }, 50);
  };

  return (
    <section id="accueil" className="bg-white">
      {/* Full-width cinematic action video hero banner */}
      <div className="relative overflow-hidden bg-[#04132B] text-white">
        {/* Live action background video */}
        <video
          ref={videoRef}
          key={activeHeroVideo.id}
          src={activeHeroVideo.src}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          poster={BRAND_ASSETS.vanHome}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
        />

        {/* Measured contrast scrim so white headline and CTAs remain crisp while the action video stays vivid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04132B]/92 via-[#04132B]/65 to-[#04132B]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#04132B]/85 via-transparent to-[#04132B]/30"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="max-w-2xl lg:col-span-8">
              <p className="text-sm font-medium text-[#7DD3FC]">
                Rouen &amp; Métropole (76)
                <span aria-hidden="true" className="mx-2 text-white/35">
                  ·
                </span>
                Intervention à domicile
                <span aria-hidden="true" className="mx-2 text-white/35">
                  ·
                </span>
                Particuliers &amp; professionnels
              </p>

              <h1 className="mt-4 text-[clamp(2.35rem,5vw,4rem)] leading-[1.06] font-bold tracking-tight text-white">
                Votre voiture comme neuve, directement chez vous.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Mister Lavage intervient à Rouen et alentours avec son véhicule atelier équipé pour
                le nettoyage intérieur complet : aspiration haute puissance, injection-extraction
                des sièges et moquettes, retrait des poils d’animaux et assainissement vapeur.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={quickWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0066CC] px-6 py-3 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#0052A3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Devis gratuit sur WhatsApp
                </a>

                <a
                  href="#tarifs"
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold whitespace-nowrap text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
                >
                  Voir les formules &amp; tarifs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-200">
                <a
                  href={`tel:+${BRAND_INFO.whatsappNumber}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-white tabular-nums transition-colors hover:text-[#7DD3FC]"
                >
                  <Phone className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
                  {BRAND_INFO.phoneDisplay}
                </a>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>{BRAND_INFO.hours}</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>Facturation pro disponible</span>
              </div>
            </div>

            {/* Quiet video controls & action switcher inside hero banner */}
            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Mettre la vidéo en pause' : 'Lire la vidéo'}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/25 bg-[#04132B]/70 px-3.5 text-xs font-semibold whitespace-nowrap text-white backdrop-blur-xs transition-colors hover:bg-[#04132B]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      Lecture
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/25 bg-[#04132B]/70 px-3.5 text-xs font-semibold whitespace-nowrap text-white backdrop-blur-xs transition-colors hover:bg-[#04132B]"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                      Son coupé
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Son actif
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 lg:justify-end">
                {HERO_VIDEOS.map((vid) => {
                  const active = vid.id === heroVideoId;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => handleSelectHeroVideo(vid.id)}
                      aria-pressed={active}
                      className={`min-h-[34px] rounded-md border px-2.5 text-xs font-medium whitespace-nowrap backdrop-blur-xs transition-colors ${
                        active
                          ? 'border-[#7DD3FC] bg-[#0066CC] text-white'
                          : 'border-white/20 bg-[#04132B]/60 text-slate-200 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {vid.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column commitment strip directly below hero */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-slate-200 border-b border-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {COMMITMENTS.map((item, idx) => (
            <div
              key={item.index}
              className={`py-6 sm:px-5 ${
                idx % 2 === 1 ? 'sm:border-l sm:border-slate-200' : 'sm:pl-0'
              } ${idx >= 2 ? 'sm:border-t sm:border-slate-200 lg:border-t-0' : ''} ${
                idx > 0 ? 'lg:border-l lg:border-slate-200 lg:pl-6' : ''
              }`}
            >
              <p className="text-xs font-semibold text-[#0066CC] tabular-nums">{item.index}.</p>
              <p className="mt-1 font-display text-base font-semibold text-[#061B3A]">
                {item.title}
              </p>
              <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Real brand banner & 3-step method */}
      <div id="prestations" className="bg-[#F4F7FB] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0066CC]">Notre savoir-faire</p>
              <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-[#061B3A]">
                Une remise à neuf visible jusque dans les moindres recoins
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Chaque intervention suit une méthode rigoureuse pour désincruster les fibres,
              assainir l’habitacle et rendre votre conduite plus agréable.
            </p>
          </div>

          {!bannerError && (
            <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
              <img
                src={BRAND_ASSETS.bannerHero}
                alt="Bannière Mister Lavage présentant des résultats avant et après sur sièges et tapis de voiture"
                referrerPolicy="no-referrer"
                onError={() => setBannerError(true)}
                className="w-full object-cover"
              />
            </div>
          )}

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-slate-200/90 pt-8 md:grid-cols-3 md:gap-10">
            {PROCESS_STEPS.map((step) => (
              <div key={step.index} className="flex flex-col">
                <span className="font-display text-sm font-bold text-[#0066CC] tabular-nums">
                  {step.index}.
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[#061B3A]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
