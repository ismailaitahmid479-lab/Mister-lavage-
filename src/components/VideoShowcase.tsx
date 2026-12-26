import { Play, Volume2, VolumeX } from 'lucide-react';
import { useRef, useState } from 'react';
import {
  PROBLEM_HIGHLIGHTS,
  REAL_VIDEOS,
  type RealVideoItem,
} from '../data/misterLavageData';

export function VideoShowcase() {
  const [activeId, setActiveId] = useState<string>(REAL_VIDEOS[0].id);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const mainVideoRef = useRef<HTMLVideoElement | null>(null);

  const activeVideo: RealVideoItem =
    REAL_VIDEOS.find((video) => video.id === activeId) ?? REAL_VIDEOS[0];

  const handleSelectVideo = (videoId: string) => {
    setActiveId(videoId);
    // Allow React to swap source then politely start playback
    window.setTimeout(() => {
      if (mainVideoRef.current) {
        mainVideoRef.current.currentTime = 0;
        const playPromise = mainVideoRef.current.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Autoplay with audio may be blocked by browser policy; native controls remain active
          });
        }
      }
    }, 60);
  };

  return (
    <section id="videos" className="bg-[#061B3A] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7DD3FC]">Preuves réelles sur le terrain</p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-white">
              Nos interventions filmées en conditions réelles
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-300">
            Aucun montage trompeur : sélectionnez une problématique ci-dessous pour visionner le
            résultat filmé directement sur nos prestations à Rouen.
          </p>
        </div>

        {/* Clickable problem-to-proof selector row */}
        <div className="mt-8 grid grid-cols-1 gap-3 border-y border-white/10 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEM_HIGHLIGHTS.map((item) => {
            const isActive = item.videoId === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectVideo(item.videoId)}
                aria-pressed={isActive}
                className={`flex flex-col rounded-lg border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] ${
                  isActive
                    ? 'border-[#7DD3FC] bg-white/[0.09]'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                }`}
              >
                <span className="font-display text-sm font-semibold text-white">{item.title}</span>
                <span className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {item.symptom}
                </span>
                <span
                  className={`mt-3 text-xs font-semibold ${
                    isActive ? 'text-[#7DD3FC]' : 'text-slate-400'
                  }`}
                >
                  {isActive ? 'Vidéo affichée' : 'Voir le résultat →'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Main video player */}
          <div className="flex flex-col lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-white/15 bg-black">
              <div
                className={`relative mx-auto w-full ${
                  activeVideo.aspectClass === 'square' ? 'aspect-square' : 'aspect-[9/16]'
                } max-h-[600px]`}
              >
                <video
                  ref={mainVideoRef}
                  key={activeVideo.id}
                  src={activeVideo.src}
                  controls
                  playsInline
                  muted={isMuted}
                  preload="metadata"
                  className="h-full w-full object-contain"
                >
                  Votre navigateur ne prend pas en charge la lecture vidéo HTML5.
                </video>
              </div>
            </div>

            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#7DD3FC]">
                  {activeVideo.category}
                  <span aria-hidden="true" className="mx-2 text-white/30">
                    ·
                  </span>
                  {activeVideo.durationLabel}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">{activeVideo.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {activeVideo.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Video selector list */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {REAL_VIDEOS.map((video, index) => {
                const isActive = video.id === activeId;
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => handleSelectVideo(video.id)}
                    aria-pressed={isActive}
                    className={`group flex w-full items-center gap-4 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] sm:gap-5 sm:py-5 ${
                      isActive ? 'bg-white/[0.06] px-3 sm:px-4' : 'px-1 hover:bg-white/[0.03] sm:px-4'
                    }`}
                  >
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-900 sm:h-24 sm:w-20">
                      <video
                        src={`${video.src}#t=1.2`}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute inset-0 flex items-center justify-center transition-colors ${
                          isActive ? 'bg-[#0066CC]/45' : 'bg-black/35 group-hover:bg-black/20'
                        }`}
                      >
                        <Play className="h-4 w-4 fill-white text-white" />
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-slate-300 tabular-nums">
                        0{index + 1}. {video.category}
                        <span aria-hidden="true" className="mx-2 text-white/30">
                          ·
                        </span>
                        {video.durationLabel}
                      </p>
                      <p className="mt-1 font-display text-base font-semibold text-white sm:text-lg">
                        {video.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                        {video.resultHighlight}
                      </p>
                    </div>

                    <span
                      className={`hidden shrink-0 text-xs font-semibold whitespace-nowrap sm:inline ${
                        isActive ? 'text-[#7DD3FC]' : 'text-slate-400 group-hover:text-white'
                      }`}
                    >
                      {isActive ? 'En lecture' : 'Regarder'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Subtle real result note */}
            <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <p className="font-display text-base font-semibold text-white">
                  Un intérieur similaire à remettre au propre ?
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Envoyez 2 photos sur WhatsApp pour un tarif précis avant notre passage.
                </p>
              </div>
              <a
                href="#reserver"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-[#0066CC] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0052A3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                Demander un devis
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
