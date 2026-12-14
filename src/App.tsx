import {useCallback, useEffect, useRef, useState} from 'react';
import {RadioIfraneArticle} from './components/RadioIfraneArticle';
import {
  type StreamStatus,
  VintageRadioPlayer,
} from './components/VintageRadioPlayer';

const STREAM_URL = 'https://mustaphi.ai.studio//stream.mp3';
const VOLUME_STORAGE_KEY = 'radio_ifrane_volume';

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [streamStatus, setStreamStatus] = useState<StreamStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [volume, setVolume] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(VOLUME_STORAGE_KEY);
      if (saved !== null) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 100) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage access restrictions
    }
    return 80;
  });
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const isPlaying = streamStatus === 'playing';

  // Dynamic canonical & OpenGraph URL resolution for SEO
  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;
  }, []);

  // Sync audio element volume & mute state
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = isMuted ? 0 : volume / 100;
    }
    try {
      localStorage.setItem(VOLUME_STORAGE_KEY, String(volume));
    } catch {
      // Ignore storage restrictions
    }
  }, [volume, isMuted]);

  // Attach real HTML5 audio stream lifecycle listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadStart = () => {
      setStreamStatus('connecting');
      setErrorMessage(null);
    };
    const handleWaiting = () => {
      setStreamStatus('connecting');
    };
    const handlePlaying = () => {
      setStreamStatus('playing');
      setErrorMessage(null);
    };
    const handlePause = () => {
      setStreamStatus((prev) => (prev === 'error' ? 'error' : 'paused'));
    };
    const handleEnded = () => {
      setStreamStatus('paused');
    };
    const handleError = () => {
      setStreamStatus('error');
      setErrorMessage('Flux direct indisponible — vérifiez votre connexion ou réessayez.');
    };

    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  // Live listening duration counter while actively playing
  useEffect(() => {
    if (streamStatus !== 'playing') return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [streamStatus]);

  const handleTogglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (streamStatus === 'playing' || streamStatus === 'connecting') {
      audio.pause();
      setStreamStatus('paused');
      return;
    }

    setStreamStatus('connecting');
    setErrorMessage(null);

    try {
      // Force fresh live edge if recovering from error or paused state
      if (streamStatus === 'error' || !audio.currentSrc) {
        audio.src = STREAM_URL;
        audio.load();
      }
      await audio.play();
    } catch {
      setStreamStatus('error');
      setErrorMessage('Impossible de démarrer la lecture du flux direct.');
    }
  }, [streamStatus]);

  const handleVolumeChange = useCallback((nextVolume: number) => {
    const clamped = Math.max(0, Math.min(100, nextVolume));
    setVolume(clamped);
    if (clamped > 0) {
      setIsMuted(false);
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      {/* Hidden native HTML5 MP3 Live Stream Audio Element */}
      <audio ref={audioRef} src={STREAM_URL} preload="none" />

      {/* Three-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#E5DEC9] bg-[#FBF9F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#direct"
            className="font-serif text-2xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8231C]"
          >
            Radio Ifrane
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-7 text-sm font-medium text-[#57534E] md:flex"
          >
            <a
              href="#direct"
              className="transition-colors hover:text-[#1C1917] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Direct
            </a>
            <a
              href="#histoire"
              className="transition-colors hover:text-[#1C1917] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Histoire
            </a>
            <a
              href="#culture"
              className="transition-colors hover:text-[#1C1917] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Culture
            </a>
            <a
              href="#programmes"
              className="transition-colors hover:text-[#1C1917] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Programmes
            </a>
            <a
              href="#apropos"
              className="transition-colors hover:text-[#1C1917] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              À propos
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <button
            type="button"
            onClick={handleTogglePlay}
            className="min-h-[40px] cursor-pointer rounded-lg bg-[#1C1917] px-4 py-2 text-xs font-semibold text-[#FBF9F5] transition-colors duration-150 hover:bg-[#C8231C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8231C]"
          >
            {isPlaying
              ? 'Mettre en pause'
              : streamStatus === 'connecting'
                ? 'Connexion…'
                : 'Écouter le direct'}
          </button>
        </div>
      </header>

      {/* Main Content Landmark */}
      <main className="mx-auto max-w-[1200px] px-6 pt-12 pb-20 sm:pt-16 sm:pb-24">
        {/* Hero Split: Editorial Presentation + Interactive Vintage Radio Player */}
        <section
          aria-labelledby="hero-title"
          className="grid grid-cols-1 items-center gap-12 pb-16 lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:pb-20"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#78716C] uppercase">
              Ifrane, Maroc · Fondée par Aziz Mustaphi
            </p>

            <h1
              id="hero-title"
              className="mt-4 font-serif text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[1.06] font-semibold tracking-tight text-[#1C1917]"
              style={{textWrap: 'balance'}}
            >
              La voix libre d’Ifrane, en streaming direct du Moyen Atlas.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.75] text-[#44403C] sm:text-[17px]">
              Radio marocaine indépendante née au cœur des cèdres d’Ifrane, Radio Ifrane réunit patrimoine amazigh, créations musicales contemporaines et récits de proximité sur un poste d’écoute en direct accessible partout dans le monde.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg bg-[#C8231C] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#AD1D17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8231C]"
              >
                {isPlaying
                  ? 'Mettre le direct en pause'
                  : streamStatus === 'connecting'
                    ? 'Connexion au flux…'
                    : 'Lancer le direct audio'}
              </button>

              <a
                href="#article-radio-ifrane"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#1C1917] underline decoration-[#C8231C]/50 underline-offset-4 transition-colors hover:text-[#C8231C] whitespace-nowrap shrink-0"
              >
                Lire l’histoire de la station
              </a>
            </div>

            <div className="mt-8 border-t border-[#E5DEC9] pt-5 text-xs text-[#78716C]">
              <span>Streaming continu MP3</span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>Moyen Atlas, Fès-Meknès</span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>Écoute interactive sans interruption</span>
            </div>
          </div>

          {/* Code-Built Vintage Radio Apparatus */}
          <VintageRadioPlayer
            isPlaying={isPlaying}
            streamStatus={streamStatus}
            volume={volume}
            isMuted={isMuted}
            elapsedSeconds={elapsedSeconds}
            errorMessage={errorMessage}
            onTogglePlay={handleTogglePlay}
            onVolumeChange={handleVolumeChange}
            onToggleMute={handleToggleMute}
          />
        </section>

        {/* Full Editorial Article on Radio Ifrane History & Cultural Significance */}
        <RadioIfraneArticle />
      </main>

      {/* Quiet Institutional Editorial Footer */}
      <footer
        id="apropos"
        className="border-t border-[#E5DEC9] bg-[#F4EFE4]/60 py-12"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 px-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-serif text-xl font-semibold text-[#1C1917]">
              Radio Ifrane
            </p>
            <address className="mt-2 text-sm not-italic text-[#57534E]">
              Radio marocaine fondée par Aziz Mustaphi · Ifrane, Moyen Atlas, Maroc
            </address>
            <p className="mt-1 text-xs text-[#78716C]">
              Diffusion audio directe · Patrimoine culturel, musique et dialogue citoyen.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#57534E]">
            <a href="#direct" className="hover:text-[#1C1917] hover:underline">
              Lecteur Direct
            </a>
            <a href="#histoire" className="hover:text-[#1C1917] hover:underline">
              Histoire
            </a>
            <a href="#culture" className="hover:text-[#1C1917] hover:underline">
              Portée Culturelle
            </a>
            <a href="#programmes" className="hover:text-[#1C1917] hover:underline">
              Programmes
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
