import React from 'react';

interface EditorialSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
}

const ARTICLE_CHAPTERS: EditorialSection[] = [
  {
    id: 'histoire',
    number: '01',
    title: "Genèse d'une voix libre au cœur du Moyen Atlas",
    paragraphs: [
      "Nichée à 1 650 mètres d'altitude entre les forêts de cèdres millénaires et les sources cristallines du Moyen Atlas, Ifrane occupe une place singulière dans l'imaginaire marocain. Longtemps perçue à travers le prisme de son architecture alpine, de ses hivers enneigés et de son calme universitaire, la ville manquait pourtant d'un miroir sonore capable de raconter sa vitalité quotidienne, ses débats et ses traditions vivantes.",
      "C'est pour répondre à ce besoin d'expression territoriale qu'est née Radio Ifrane, fondée par Aziz Mustaphi. Dès ses premiers essais de diffusion, la station s'est affirmée comme une radio marocaine de proximité résolument indépendante dans son ton : un espace où la rigueur éditoriale rencontre la chaleur de la veillée atlasienne, loin de l'uniformité des grands formats métropolitains.",
    ],
  },
  {
    id: 'aziz-mustaphi',
    number: '02',
    title: "La vision fondatrice d'Aziz Mustaphi",
    paragraphs: [
      "Pour Aziz Mustaphi, fonder Radio Ifrane relevait autant d'un engagement culturel que d'une passion pour l'art radiophonique. Convaincu que la radio demeure le média le plus intime et le plus fédérateur, il a imaginé une antenne qui accompagne aussi bien les artisans d'Azrou et les étudiants d'Ifrane que les auditeurs curieux du Maroc et de l'étranger.",
      "Sous son impulsion, la ligne éditoriale a privilégié l'authenticité de la parole et la transmission intergénérationnelle. Plutôt que de figer la région dans une carte postale hivernale, Aziz Mustaphi a voulu faire entendre la vie réelle du Moyen Atlas : les enjeux écologiques liés à la préservation de la cédraie, les initiatives associatives locales, la créativité des jeunes musiciens et les récits des aînés.",
    ],
  },
  {
    id: 'culture',
    number: '03',
    title: 'Portée culturelle et patrimoine sonore marocain',
    paragraphs: [
      "Sur le plan culturel, Radio Ifrane joue un rôle déterminant de passeur de mémoire. Sa programmation tisse un dialogue constant entre les répertoires amazighs du Moyen Atlas — notamment l'ahidus, la poésie orale izlan et les luths traditionnels — et les courants contemporains de la scène musicale marocaine, du chaâbi revisité au jazz fusion et aux musiques acoustiques du monde.",
      "Au-delà de la musique, la station constitue un véritable forum citoyen. Les émissions littéraires, les chroniques d'histoire régionale et les entretiens avec des chercheurs, poètes et acteurs du développement durable font de Radio Ifrane une archive vivante du patrimoine immatériel marocain. Chaque prise d'antenne rappelle que la culture d'Ifrane se conjugue à la fois en français, en arabe et en tamazight.",
    ],
  },
  {
    id: 'streaming',
    number: '04',
    title: "Des ondes d'altitude au streaming direct mondial",
    paragraphs: [
      "En adoptant la diffusion en streaming direct sur Internet, Radio Ifrane a franchi les reliefs du Moyen Atlas pour relier la ville à sa diaspora et aux amoureux du Maroc aux quatre coins du globe. Qu'elle soit écoutée depuis un atelier à Fès, une bibliothèque universitaire à Ifrane ou un salon à Montréal ou Paris, l'antenne conserve intacte sa signature sonore chaleureuse.",
      "Le lecteur radio intégré à cette page rend hommage à cette continuité entre la nostalgie des récepteurs portatifs d'époque et la clarté du streaming audio numérique : tourner le cadran vers Radio Ifrane, c'est retrouver instantanément le souffle des cèdres et la voix singulière d'une radio marocaine fidèle à ses racines.",
    ],
  },
];

interface ProgramSlot {
  time: string;
  title: string;
  theme: string;
  duration: string;
}

const PROGRAM_HIGHLIGHTS: ProgramSlot[] = [
  {
    time: '08:00 — 10:30',
    title: "Matinales des Cèdres",
    theme: 'Actualité du Moyen Atlas, météo des sommets et sélection acoustique',
    duration: 'En direct quotidien',
  },
  {
    time: '13:00 — 15:00',
    title: 'Mémoires Amazighes & Ahidus',
    theme: 'Patrimoine oral, luths du Moyen Atlas et archives commentées',
    duration: 'Chronique culturelle',
  },
  {
    time: '18:00 — 20:00',
    title: 'Carrefour Al Akhawayn & Citoyenneté',
    theme: 'Débats, littérature francophone et initiatives locales à Ifrane',
    duration: 'Émission interactive',
  },
  {
    time: '21:30 — 00:00',
    title: "Nuits d'Ifrane",
    theme: 'Musiques nocturnes, jazz marocain et sessions longues sans interruption',
    duration: 'Flux continu MP3',
  },
];

export const RadioIfraneArticle: React.FC = () => {
  return (
    <article
      id="article-radio-ifrane"
      aria-labelledby="article-heading"
      className="border-t border-[#E5DEC9] pt-16 sm:pt-20"
    >
      {/* Editorial Article Header */}
      <header className="max-w-3xl">
        <p className="text-xs font-medium tracking-[0.2em] text-[#78716C] uppercase">
          Monographie éditoriale · Histoire &amp; Culture du Maroc
        </p>
        <h2
          id="article-heading"
          className="mt-3 font-serif text-3xl leading-[1.12] font-semibold text-[#1C1917] sm:text-5xl"
          style={{textWrap: 'balance'}}
        >
          Radio Ifrane : l’écho d’Aziz Mustaphi et la mémoire vivante du Moyen Atlas
        </h2>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#57534E]">
          <span>Par la Rédaction de Radio Ifrane</span>
          <span aria-hidden="true">·</span>
          <span>Ifrane, Région Fès-Meknès</span>
          <span aria-hidden="true">·</span>
          <time dateTime="2026-12-14">Dossier de référence</time>
          <span aria-hidden="true">·</span>
          <span>6 min de lecture</span>
        </div>
      </header>

      <hr className="my-10 border-[#E5DEC9]" />

      {/* Two-Column Asymmetric Reading Canvas (70% Essay / 30% Curatorial Margin Dossier) */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        {/* Main Editorial Narrative */}
        <div className="max-w-[68ch]">
          {ARTICLE_CHAPTERS.map((chapter, chapterIdx) => (
            <section
              key={chapter.id}
              id={chapter.id}
              aria-labelledby={`heading-${chapter.id}`}
              className={chapterIdx > 0 ? 'mt-12' : ''}
            >
              <h3
                id={`heading-${chapter.id}`}
                className="font-serif text-2xl font-semibold text-[#1C1917] sm:text-3xl"
                style={{textWrap: 'balance'}}
              >
                <span className="mr-2.5 font-mono text-sm font-medium text-[#C8231C] tabular-nums">
                  {chapter.number}.
                </span>
                {chapter.title}
              </h3>

              <div className="mt-4 space-y-5 text-[16.5px] leading-[1.82] text-[#292524]">
                {chapter.paragraphs.map((paragraph, pIdx) => {
                  const isFirstLead = chapterIdx === 0 && pIdx === 0;
                  return (
                    <p
                      key={pIdx}
                      className={
                        isFirstLead
                          ? 'first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:leading-[0.82] first-letter:font-bold first-letter:text-[#C8231C]'
                          : ''
                      }
                    >
                      {paragraph}
                    </p>
                  );
                })}
              </div>

              {/* Editorial Pull Quote after Chapter 2 */}
              {chapterIdx === 1 && (
                <blockquote className="my-10 border-y border-[#DED6C6] py-7 font-serif text-2xl leading-snug italic text-[#1C1917] sm:text-[27px]">
                  « Faire entendre Ifrane telle qu’elle respire : entre la rigueur de l’information locale, la fierté amazighe et l’ouverture universelle de ses ondes. »
                  <footer className="mt-3 font-sans text-xs font-medium tracking-widest text-[#78716C] not-italic uppercase">
                    L’esprit fondateur de Radio Ifrane — Aziz Mustaphi
                  </footer>
                </blockquote>
              )}
            </section>
          ))}
        </div>

        {/* Right Margin Column: Curatorial Fiche & Cultural Landmarks */}
        <aside aria-label="Fiche d'identité de Radio Ifrane" className="lg:pt-1">
          <div className="border-t border-[#1C1917] pt-5">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#1C1917] uppercase">
              Fiche Technique &amp; Patrimoine
            </h3>
            <dl className="mt-5 divide-y divide-[#E5DEC9] text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#78716C]">Station</dt>
                <dd className="text-right font-medium text-[#1C1917]">Radio Ifrane</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#78716C]">Fondateur</dt>
                <dd className="text-right font-medium text-[#1C1917]">Aziz Mustaphi</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#78716C]">Ville d’ancrage</dt>
                <dd className="text-right font-medium text-[#1C1917]">Ifrane, Maroc</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#78716C]">Territoire</dt>
                <dd className="text-right font-medium text-[#1C1917]">Moyen Atlas</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#78716C]">Altitude</dt>
                <dd className="text-right font-mono text-xs font-medium text-[#1C1917] tabular-nums">
                  1 650 m
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#78716C]">Format direct</dt>
                <dd className="text-right font-mono text-xs font-medium text-[#1C1917]">
                  Audio MP3 24/7
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#78716C]">Expressions</dt>
                <dd className="text-right font-medium text-[#1C1917]">
                  Français · Arabe · Amazighe
                </dd>
              </div>
            </dl>

            {/* Minimal Topographic Atlas Motif (pure inline SVG) */}
            <figure className="mt-8 border-t border-[#E5DEC9] pt-6">
              <div className="rounded-lg bg-[#F4EFE4] p-4">
                <svg
                  viewBox="0 0 260 96"
                  className="w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M 8 82 Q 45 58, 78 66 T 146 42 T 212 52 L 252 38"
                    fill="none"
                    stroke="#C8231C"
                    strokeWidth="1.5"
                    strokeOpacity="0.65"
                  />
                  <path
                    d="M 8 72 Q 52 38, 92 48 T 165 24 T 252 30"
                    fill="none"
                    stroke="#1C1917"
                    strokeWidth="1.2"
                    strokeOpacity="0.35"
                  />
                  <path
                    d="M 8 88 Q 62 72, 114 78 T 192 64 T 252 72"
                    fill="none"
                    stroke="#78716C"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <circle cx="146" cy="42" r="3.5" fill="#C8231C" />
                </svg>
              </div>
              <figcaption className="mt-2.5 font-serif text-xs italic text-[#78716C]">
                Fig. 2 — Courbe altimétrique symbolique d’Ifrane et portée hertzienne du Moyen Atlas.
              </figcaption>
            </figure>
          </div>
        </aside>
      </div>

      {/* Editorial Programme Schedule Strip */}
      <section
        id="programmes"
        aria-labelledby="programmes-heading"
        className="mt-16 border-t border-[#E5DEC9] pt-12"
      >
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#78716C] uppercase">
              Grille culturelle &amp; musicale
            </p>
            <h3
              id="programmes-heading"
              className="mt-2 font-serif text-2xl font-semibold text-[#1C1917] sm:text-3xl"
            >
              Rendez-vous de l’antenne
            </h3>
          </div>
          <p className="text-xs text-[#78716C]">
            Horaires indicatifs du Maroc (GMT+1) · Streaming continu
          </p>
        </div>

        <div className="mt-8 divide-y divide-[#E5DEC9] border-y border-[#E5DEC9]">
          {PROGRAM_HIGHLIGHTS.map((slot) => (
            <div
              key={slot.title}
              className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[150px_1fr_auto] sm:items-center sm:gap-6"
            >
              <span className="font-mono text-xs font-medium text-[#C8231C] tabular-nums">
                {slot.time}
              </span>
              <div>
                <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                  {slot.title}
                </h4>
                <p className="mt-0.5 text-sm text-[#57534E]">{slot.theme}</p>
              </div>
              <span className="text-xs font-medium text-[#78716C] sm:text-right">
                {slot.duration}
              </span>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
};
