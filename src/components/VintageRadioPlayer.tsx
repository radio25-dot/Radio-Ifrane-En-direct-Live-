import React, {useState} from 'react';
import {Headphones, Pause, Play, RotateCcw, Volume2, VolumeX} from 'lucide-react';

export type StreamStatus = 'idle' | 'connecting' | 'playing' | 'paused' | 'error';

interface DialStation {
  freq: string;
  label: string;
  needlePercent: number;
  dialAngle: number;
}

const DIAL_STATIONS: DialStation[] = [
  {freq: '94.6', label: "Nuits d'Ifrane", needlePercent: 28, dialAngle: -48},
  {freq: '98.4', label: 'Direct Moyen Atlas', needlePercent: 54, dialAngle: 12},
  {freq: '101.2', label: 'Culture & Archives', needlePercent: 76, dialAngle: 68},
];

interface VintageRadioPlayerProps {
  isPlaying: boolean;
  streamStatus: StreamStatus;
  volume: number;
  isMuted: boolean;
  elapsedSeconds: number;
  errorMessage: string | null;
  onTogglePlay: () => void;
  onVolumeChange: (value: number) => void;
  onToggleMute: () => void;
}

function formatDuration(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${mm}:${ss}`;
  }
  return `${mm}:${ss}`;
}

export const VintageRadioPlayer: React.FC<VintageRadioPlayerProps> = ({
  isPlaying,
  streamStatus,
  volume,
  isMuted,
  elapsedSeconds,
  errorMessage,
  onTogglePlay,
  onVolumeChange,
  onToggleMute,
}) => {
  const [stationIndex, setStationIndex] = useState<number>(1);
  const [antennaExtended, setAntennaExtended] = useState<boolean>(true);
  const [headphoneMode, setHeadphoneMode] = useState<boolean>(false);

  const currentStation = DIAL_STATIONS[stationIndex];
  const effectiveVolume = isMuted ? 0 : volume;
  const volumeRotation = -135 + (effectiveVolume / 100) * 270;
  const powerRotation = isPlaying || streamStatus === 'connecting' ? 42 : -38;

  const handleCycleStation = () => {
    setStationIndex((prev) => (prev + 1) % DIAL_STATIONS.length);
    if (streamStatus === 'idle' || streamStatus === 'paused') {
      onTogglePlay();
    }
  };

  const handleStepVolumeKnob = () => {
    const next = effectiveVolume >= 90 ? 35 : Math.min(100, effectiveVolume + 20);
    onVolumeChange(next);
  };

  const statusText = (() => {
    switch (streamStatus) {
      case 'connecting':
        return 'Connexion au flux direct…';
      case 'playing':
        return headphoneMode
          ? 'En direct · Écoute casque active'
          : 'En direct · Flux audio continu';
      case 'paused':
        return 'Diffusion en pause';
      case 'error':
        return errorMessage ?? 'Flux momentanément inaccessible';
      default:
        return 'Prêt pour le streaming direct';
    }
  })();

  return (
    <section
      id="direct"
      aria-label="Lecteur radio vintage en direct de Radio Ifrane"
      className="w-full"
    >
      {/* Studio Backdrop inspired by the retro teal photograph */}
      <div
        className="relative overflow-hidden rounded-2xl border border-[#49848F]/30 px-4 pt-10 pb-8 sm:px-8 sm:pt-14 sm:pb-10"
        style={{
          background:
            'radial-gradient(circle at 52% 24%, #7EBAC5 0%, #64A5B2 52%, #4F8E9B 100%)',
        }}
      >
        {/* Subtle studio horizon plane */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 opacity-45"
          style={{
            background:
              'linear-gradient(180deg, rgba(66, 126, 138, 0) 0%, rgba(49, 102, 113, 0.55) 100%)',
          }}
        />

        {/* Physical Radio Apparatus + Cord + Earphones Stage */}
        <div className="relative mx-auto flex max-w-[460px] flex-col items-center">
          {/* Upper Hardware Assembly: Antenna + Handle */}
          <div className="relative z-10 w-[86%] max-w-[360px]">
            {/* Telescopic Chrome Antenna (top-left behind handle) */}
            <button
              type="button"
              onClick={() => setAntennaExtended((prev) => !prev)}
              aria-pressed={antennaExtended}
              title={
                antennaExtended
                  ? "Rétracter l'antenne télescopique"
                  : "Déployer l'antenne télescopique"
              }
              className="group absolute -left-1 bottom-0 z-0 flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <div
                className={`flex flex-col items-center transition-transform duration-300 ease-out ${
                  antennaExtended ? '-translate-y-3' : 'translate-y-5'
                }`}
              >
                {/* Chrome spherical ball tip */}
                <span
                  className="h-3.5 w-3.5 rounded-full shadow-md"
                  style={{
                    background:
                      'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #B4BBC0 55%, #4A5154 100%)',
                  }}
                />
                {/* Upper thin mast */}
                <span className="h-14 w-[4px] bg-gradient-to-r from-[#788084] via-[#F2F5F7] to-[#565C5F]" />
                {/* Lower thicker sleeve */}
                <span className="h-12 w-[6px] rounded-t-[1px] bg-gradient-to-r from-[#6D7579] via-[#E4E8EB] to-[#4A5053]" />
              </div>
              <span className="sr-only">Antenne télescopique</span>
            </button>

            {/* Carry Handle & Chrome Side Brackets */}
            <div className="relative z-10 mx-auto flex w-[84%] flex-col items-center pt-10">
              {/* Red Rectangular Top Bar Handle */}
              <div className="radio-handle relative z-20 h-5 w-full rounded-[5px]" />
              {/* Left & Right Vertical Chrome Brackets */}
              <div className="flex w-[92%] justify-between">
                <div className="radio-chrome-bracket h-8 w-3.5 rounded-b-[2px]" />
                <div className="radio-chrome-bracket h-8 w-3.5 rounded-b-[2px]" />
              </div>
            </div>
          </div>

          {/* Main Cream Radio Housing */}
          <div className="radio-casing relative z-20 w-full max-w-[390px] rounded-[22px] px-4 pt-3 pb-5 sm:px-5 sm:pt-3.5 sm:pb-6">
            {/* Subtle Left Side Tuning/Volume Edge Wheel Hint (as seen in reference photo) */}
            <div
              aria-hidden="true"
              className="absolute top-12 -left-1.5 h-10 w-2 rounded-l-full bg-gradient-to-b from-[#EDE2CA] via-[#D4C4A1] to-[#AE9D79] shadow-sm"
            />

            {/* Top Deck Embossed Gold/Brass Wordmark */}
            <div className="mb-2.5 flex items-center justify-center">
              <span
                className="font-serif text-[13px] font-bold tracking-[0.26em] uppercase select-none"
                style={{
                  color: '#C78A24',
                  textShadow:
                    '0 1px 0 rgba(255, 248, 224, 0.85), 0 -1px 1px rgba(105, 68, 12, 0.35)',
                }}
              >
                RADIO IFRANE
              </span>
            </div>

            {/* Recessed Crimson Red Upper Panel */}
            <div className="radio-red-bezel flex items-center justify-between gap-2.5 rounded-[13px] px-2.5 py-2.5 sm:gap-3 sm:px-3.5">
              {/* Left Small Knob: Volume */}
              <button
                type="button"
                onClick={handleStepVolumeKnob}
                aria-label={`Régler le volume (actuellement ${effectiveVolume}%)`}
                title={`Volume : ${effectiveVolume}% (cliquer pour ajuster)`}
                className="radio-knob-skirt relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span
                  className="radio-knob-mustard relative flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-200 ease-out"
                  style={{transform: `rotate(${volumeRotation}deg)`}}
                >
                  <span className="absolute top-1 h-2 w-[2.5px] rounded-full bg-[#8D5808]" />
                </span>
              </button>

              {/* Center Teal/Slate Frequency Dial Window */}
              <div className="radio-dial-glass relative h-14 flex-1 overflow-hidden rounded-[6px] border border-white/15 px-2.5 py-1.5">
                {/* Warm Incandescent Backlight when active */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                    isPlaying || streamStatus === 'connecting'
                      ? 'opacity-100'
                      : 'opacity-20'
                  }`}
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 55%, rgba(246, 198, 102, 0.24) 0%, rgba(246, 198, 102, 0.04) 70%, transparent 100%)',
                  }}
                />

                {/* Glass Diagonal Reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(125deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 38%, transparent 40%)',
                  }}
                />

                {/* Scale Ticks & Frequency Labels */}
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between font-mono text-[9px] tracking-tight text-[#DFECEE]/85 tabular-nums">
                    <span>88</span>
                    <span>92</span>
                    <span className="font-semibold text-[#F6C45B]">98.4</span>
                    <span>104</span>
                    <span>108</span>
                  </div>

                  {/* Horizontal Scale Bar with Fine Graduation Ticks */}
                  <div className="relative my-0.5 flex h-3 items-center">
                    <div className="h-[1px] w-full bg-[#D9E8EA]/55" />
                    <div className="absolute inset-0 flex justify-between px-0.5">
                      {Array.from({length: 21}).map((_, idx) => (
                        <span
                          key={idx}
                          className={`w-[1px] bg-[#D9E8EA]/70 ${
                            idx % 5 === 0 ? 'h-3' : 'mt-0.5 h-2'
                          }`}
                        />
                      ))}
                    </div>
                    {/* Sliding Glowing Tuning Needle */}
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 -bottom-1 w-[2.5px] rounded-full bg-[#F55139] shadow-[0_0_8px_rgba(245,81,57,0.9)] transition-transform duration-300 ease-out"
                      style={{
                        left: `${currentStation.needlePercent}%`,
                        transform: 'translateX(-50%)',
                      }}
                    />
                  </div>

                  {/* Bottom Station Markings */}
                  <div className="flex items-center justify-between font-mono text-[8.5px] tracking-wider text-[#BBD6DA] uppercase tabular-nums">
                    <span>FM</span>
                    <span>IFRANE</span>
                    <span
                      className={
                        streamStatus === 'playing'
                          ? 'font-semibold text-[#F7C96A]'
                          : 'text-[#9BBAC0]'
                      }
                    >
                      {streamStatus === 'playing'
                        ? 'ON AIR'
                        : streamStatus === 'connecting'
                          ? 'SYNC…'
                          : 'ATLAS'}
                    </span>
                    <span>{currentStation.freq}</span>
                  </div>
                </div>
              </div>

              {/* Right Small Knob: Power / Play-Pause */}
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={
                  isPlaying ? 'Mettre la radio en pause' : 'Allumer et écouter la radio'
                }
                title={isPlaying ? 'Mettre en pause' : 'Allumer Radio Ifrane'}
                className="radio-knob-skirt relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span
                  className="radio-knob-mustard relative flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-200 ease-out"
                  style={{transform: `rotate(${powerRotation}deg)`}}
                >
                  <span className="absolute top-1 h-2 w-[2.5px] rounded-full bg-[#8D5808]" />
                </span>
              </button>
            </div>

            {/* Lower Front Face: Molded Speaker Louvers (Left) + Large Circular Tuning Dial (Right) */}
            <div className="mt-4 grid grid-cols-[1.15fr_1fr] items-center gap-4 px-1">
              {/* Left: Horizontal Recessed Speaker Grille */}
              <div className="relative flex flex-col gap-[7px] py-1">
                {Array.from({length: 7}).map((_, idx) => (
                  <div
                    key={idx}
                    className="radio-louver relative h-[9px] w-full overflow-hidden rounded-full"
                  >
                    {/* Subtle internal acoustic level shimmer when genuinely playing */}
                    {streamStatus === 'playing' && (
                      <div
                        aria-hidden="true"
                        className="radio-animate-eq h-full w-full bg-[#F5B942]/18"
                        style={{
                          animationDelay: `${idx * 90}ms`,
                          animationDuration: `${0.75 + (idx % 3) * 0.22}s`,
                        }}
                      />
                    )}
                  </div>
                ))}

                {/* Genuine Live Stream Telemetry Micro-Indicator below louvers */}
                <div className="mt-1 flex items-center justify-between text-[11px] font-medium text-[#5A5040]">
                  <span className="flex items-center gap-1.5">
                    {streamStatus === 'playing' && (
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 rounded-full bg-[#C8231C]"
                      />
                    )}
                    <span>
                      {streamStatus === 'playing'
                        ? 'En direct'
                        : streamStatus === 'connecting'
                          ? 'Connexion…'
                          : 'Ifrane FM'}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-[#746854]">
                    {currentStation.freq} MHz
                  </span>
                </div>
              </div>

              {/* Right: Large Circular Rotary Tuning Dial */}
              <div className="flex items-center justify-center">
                <button
                  type="button"
                  onClick={handleCycleStation}
                  aria-label={`Syntoniseur rotatif — station actuelle ${currentStation.freq} MHz (${currentStation.label}). Cliquer pour changer de repère`}
                  title={`Syntoniseur : ${currentStation.freq} MHz · ${currentStation.label}`}
                  className="group relative flex h-32 w-32 cursor-pointer items-center justify-center rounded-full bg-[#EAE0C8] shadow-[inset_0_2px_6px_rgba(110,94,65,0.34),0_1px_0_rgba(255,255,255,0.8)] transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8231C]"
                >
                  {/* Radial Ticks & Vintage Numerals SVG */}
                  <svg
                    viewBox="0 0 140 140"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    {Array.from({length: 24}).map((_, idx) => {
                      const angle = (idx * 360) / 24;
                      const isMajor = idx % 4 === 0;
                      return (
                        <line
                          key={idx}
                          x1="70"
                          y1={isMajor ? '7' : '10'}
                          x2="70"
                          y2="16"
                          stroke="#3B3328"
                          strokeWidth={isMajor ? '1.8' : '1'}
                          strokeLinecap="round"
                          transform={`rotate(${angle} 70 70)`}
                        />
                      );
                    })}
                    <text
                      x="70"
                      y="27"
                      textAnchor="middle"
                      fill="#2B251D"
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      98
                    </text>
                    <text
                      x="114"
                      y="54"
                      textAnchor="middle"
                      fill="#2B251D"
                      fontSize="8.5"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      104
                    </text>
                    <text
                      x="112"
                      y="96"
                      textAnchor="middle"
                      fill="#2B251D"
                      fontSize="8.5"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      108
                    </text>
                    <text
                      x="70"
                      y="121"
                      textAnchor="middle"
                      fill="#2B251D"
                      fontSize="8.5"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      88
                    </text>
                    <text
                      x="27"
                      y="96"
                      textAnchor="middle"
                      fill="#2B251D"
                      fontSize="8.5"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      92
                    </text>
                    <text
                      x="28"
                      y="54"
                      textAnchor="middle"
                      fill="#2B251D"
                      fontSize="8.5"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      95
                    </text>
                  </svg>

                  {/* Sculpted Mustard-Yellow Fluted Center Knob */}
                  <div
                    className="radio-knob-mustard relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D48D1E] transition-transform duration-300 ease-out"
                    style={{transform: `rotate(${currentStation.dialAngle}deg)`}}
                  >
                    {/* Fluted grip notches */}
                    {Array.from({length: 12}).map((_, idx) => (
                      <span
                        key={idx}
                        aria-hidden="true"
                        className="absolute h-full w-[3px] rounded-full bg-[#B4700D]/25"
                        style={{transform: `rotate(${idx * 15}deg)`}}
                      />
                    ))}
                    {/* Inner recessed cap */}
                    <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#F4BF54] to-[#D6901D] shadow-inner">
                      <span className="font-serif text-[8px] font-bold tracking-widest text-[#865008] uppercase">
                        IFRANE
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute top-1 h-1.5 w-1.5 rounded-full bg-[#7A4404]"
                      />
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Molded Cream Radio Feet */}
          <div
            aria-hidden="true"
            className="relative z-10 -mt-1 flex w-[310px] justify-between px-4"
          >
            <span className="h-2.5 w-7 rounded-b-md bg-gradient-to-b from-[#C7B796] to-[#9E8E6E] shadow-md" />
            <span className="h-2.5 w-7 rounded-b-md bg-gradient-to-b from-[#C7B796] to-[#9E8E6E] shadow-md" />
          </div>

          {/* Coiled Red Cord + Vintage White & Red Foam Earphones (Pure SVG + CSS) */}
          <div className="relative -mt-3 w-full max-w-[430px] pt-2">
            <svg
              viewBox="0 0 430 105"
              className="w-full overflow-visible drop-shadow-[0_6px_6px_rgba(16,44,52,0.28)]"
              aria-hidden="true"
            >
              {/* Soft ground shadow under cable */}
              <path
                d="M 48 10 C 12 28, 12 68, 86 78 C 165 88, 290 66, 336 42 C 362 28, 392 42, 368 62 C 344 82, 232 95, 185 84 C 155 76, 178 48, 222 54 C 258 58, 292 70, 316 74"
                fill="none"
                stroke="rgba(22, 56, 65, 0.25)"
                strokeWidth="5"
                strokeLinecap="round"
                transform="translate(0, 4)"
              />
              {/* Main red cord loop from left flank of radio */}
              <path
                d="M 48 8 C 12 28, 14 68, 86 78 C 168 89, 294 65, 336 42 C 362 28, 392 42, 368 62 C 344 82, 234 95, 185 84 C 155 76, 178 48, 222 54"
                fill="none"
                stroke="#C9241D"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              {/* Secondary branch cord to right earphone */}
              <path
                d="M 222 54 C 262 59, 286 74, 326 74"
                fill="none"
                stroke="#C9241D"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>

            {/* Left & Right Vintage White-Stem & Red-Foam Earphones */}
            <button
              type="button"
              onClick={() => setHeadphoneMode((prev) => !prev)}
              aria-pressed={headphoneMode}
              title={
                headphoneMode
                  ? 'Désactiver le mode écouteurs vintage'
                  : 'Activer le mode écouteurs vintage'
              }
              className="group absolute bottom-3 left-1/2 flex -translate-x-1/2 cursor-pointer items-center gap-10 rounded-full px-3 py-1 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {/* Left Earphone (red tip left, white tapered stem right) */}
              <span className="flex items-center drop-shadow-[0_6px_6px_rgba(14,40,48,0.35)]">
                <span className="h-6 w-6 rounded-l-[12px] rounded-r-[5px] bg-gradient-to-b from-[#EB3B32] via-[#D3231B] to-[#9E160F]" />
                <span className="h-3.5 w-10 rounded-r-sm bg-gradient-to-b from-[#FAF7F0] to-[#DDD5C4]" />
              </span>

              {/* Right Earphone (white tapered stem left, red tip right) */}
              <span className="flex items-center drop-shadow-[0_6px_6px_rgba(14,40,48,0.35)]">
                <span className="h-3.5 w-10 rounded-l-sm bg-gradient-to-b from-[#FAF7F0] to-[#DDD5C4]" />
                <span className="h-6 w-6 rounded-l-[5px] rounded-r-[12px] bg-gradient-to-b from-[#EB3B32] via-[#D3231B] to-[#9E160F]" />
              </span>
              <span className="sr-only">Basculer le mode écouteurs vintage</span>
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Control Deck below the Radio Stage */}
      <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#E5DEC9] bg-[#F4EFE4] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onTogglePlay}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg bg-[#C8231C] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#AD1D17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8231C]"
          >
            {streamStatus === 'error' ? (
              <>
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Réessayer le flux</span>
              </>
            ) : isPlaying ? (
              <>
                <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Mettre en pause</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {streamStatus === 'connecting'
                    ? 'Connexion…'
                    : 'Écouter le direct'}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setHeadphoneMode((prev) => !prev)}
            aria-pressed={headphoneMode}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917] ${
              headphoneMode
                ? 'border-[#1C1917] bg-[#1C1917] text-[#FBF9F5]'
                : 'border-[#D8CFC0] bg-[#FBF9F5] text-[#292524] hover:border-[#B8AD99]'
            }`}
          >
            <Headphones className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Écouteurs</span>
          </button>
        </div>

        {/* Volume Slider & Live Duration Readout */}
        <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Réactiver le son' : 'Couper le son'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#D8CFC0] bg-[#FBF9F5] text-[#292524] transition-colors hover:border-[#B8AD99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <label htmlFor="radio-volume-slider" className="sr-only">
              Volume de Radio Ifrane
            </label>
            <input
              id="radio-volume-slider"
              type="range"
              min={0}
              max={100}
              value={effectiveVolume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              className="h-2 w-24 cursor-pointer accent-[#C8231C]"
            />
            <span className="w-9 font-mono text-xs text-[#57534E] tabular-nums">
              {effectiveVolume}%
            </span>
          </div>

          <div className="flex items-center gap-2 border-l border-[#DED6C6] pl-4 text-xs text-[#57534E]">
            <span className="font-mono font-medium text-[#1C1917] tabular-nums">
              {formatDuration(elapsedSeconds)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate max-w-[190px]">{statusText}</span>
          </div>
        </div>
      </div>

      {/* Caption under Apparatus (Museum Figure Convention) */}
      <p className="mt-2.5 font-serif text-xs italic text-[#78716C]">
        Fig. 1 — Récepteur Radio Ifrane modèle « Atlas », synthétisé intégralement en code et relié au flux direct MP3.
      </p>
    </section>
  );
};
