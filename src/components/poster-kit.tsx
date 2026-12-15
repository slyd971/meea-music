'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { posterBody, posterDisplay } from '@/lib/poster-fonts';
import type { Artist, ArtistPosterConfig } from '@/types/artist';

/**
 * Présentation « poster » : les codes visuels des press kits DJ (hero clair, titre
 * condensé, boutons noirs, sections sombres à plat) sur la structure du template singer.
 */

type Props = { artist: Artist & { poster: ArtistPosterConfig } };

const display = '!font-[family-name:var(--poster-font-display)]';
const dark = '#0a0a0a';

const navItems = [
  { label: 'Écouter', href: '#listen' },
  { label: 'À propos', href: '#about' },
  { label: 'Scènes', href: '#references' },
  { label: 'YouTube', href: '#youtube' },
  { label: 'Galerie', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

function Shell({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div
      className={`${posterDisplay.variable} ${posterBody.variable} poster-grain relative min-h-screen overflow-x-hidden font-[family-name:var(--poster-font-body)] ${
        light ? 'bg-[#e6e6e8] text-[#0a0a0a]' : 'bg-[#0a0a0a] text-white'
      }`}
    >
      {children}
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#a78bfa] md:text-xs">
      {children}
    </p>
  );
}

function Title({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className={`${display} mt-3 text-5xl leading-[0.95] font-bold uppercase tracking-tight md:text-7xl`}
    >
      {children}
    </h2>
  );
}

function PlatformIcon({ name }: { name: string }) {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 } as const;
  switch (name) {
    case 'Instagram':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'TikTok':
      return (
        <svg {...common}>
          <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5" />
          <path d="M14 4c.4 2.3 2 3.8 4.5 4" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="12" rx="3.5" />
          <path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor" />
        </svg>
      );
    case 'Apple Music':
      return (
        <svg {...common}>
          <path d="M9 17.5V6.5l9-2v11" />
          <circle cx="7" cy="17.5" r="2.2" fill="currentColor" />
          <circle cx="16" cy="15.5" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'SoundCloud':
      return (
        <svg {...common}>
          <path d="M3 14v3M6 12v5M9 10v7M12 8.5V17h6.2a3.3 3.3 0 0 0 .4-6.6A5.2 5.2 0 0 0 12 8.5z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M7.5 9.5c3-1 6.5-.7 9 .8M8 12.6c2.4-.7 5-.4 7.2.8M8.6 15.4c1.8-.5 3.6-.3 5.2.6" />
        </svg>
      );
  }
}

function Header({ artist, prefix = false }: { artist: Artist; prefix?: boolean }) {
  const [open, setOpen] = useState(false);
  const href = (h: string) => (prefix ? `/${h}` : h);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur">
      <div className="mx-auto flex h-[69px] max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className={`${display} text-3xl font-bold tracking-[0.12em] text-white uppercase`}>
          {artist.stageName}
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={href(item.href)}
              className="text-[11px] font-medium tracking-[0.24em] text-white/80 uppercase transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href={href('#contact')}
            className="rounded-md bg-[#7c3aed] px-6 py-2.5 text-[11px] font-semibold tracking-[0.22em] text-white uppercase transition hover:bg-[#8f4dff]"
          >
            Booker
          </a>
        </nav>
        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center lg:hidden"
        >
          <span className="space-y-1.5">
            <span className="block h-px w-5 bg-white" />
            <span className="block h-px w-5 bg-white" />
            <span className="block h-px w-5 bg-white" />
          </span>
        </button>
      </div>
      {open && (
        <div className="grid grid-cols-2 gap-2 border-t border-white/10 bg-[#0a0a0a] p-3 lg:hidden">
          {[...navItems, { label: 'Booker', href: '#contact' }].map((item) => (
            <a
              key={item.label}
              href={href(item.href)}
              onClick={() => setOpen(false)}
              className={`rounded-sm border px-3 py-3 text-[11px] tracking-[0.2em] text-white uppercase ${
                item.label === 'Booker'
                  ? 'col-span-2 border-[#7c3aed] bg-[#7c3aed] text-center font-semibold'
                  : 'border-white/10 font-medium'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero({ artist }: Props) {
  const { poster } = artist;
  const listen = artist.streamingLinks[0];

  return (
    <section
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
      style={{ backgroundColor: poster.backdrop, color: dark }}
    >
      <div className="absolute inset-x-0 top-[69px] h-[52svh] md:inset-y-0 md:top-0 md:left-[38%] md:h-auto">
        <Image
          src={poster.heroImage.src}
          alt={poster.heroImage.alt}
          fill
          priority
          sizes="(min-width: 768px) 62vw, 100vw"
          className="object-cover md:translate-x-[8%]"
          style={{
            objectPosition: poster.heroImage.position ?? 'center',
            maskImage: 'linear-gradient(to right, transparent 0%, #000 22%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 22%)',
          }}
        />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pt-[calc(69px+52svh+1.5rem)] pb-10 md:justify-center md:px-6 md:pt-28 md:pb-10">
        <h1
          className={`${display} text-[4.6rem] leading-[0.9] font-bold tracking-tight uppercase sm:text-[7rem] md:text-[9.5rem] xl:text-[11rem]`}
        >
          {artist.stageName}
          <span className="mt-3 block text-[0.34em] leading-[1.1] tracking-[0.02em]">
            {poster.accent}
          </span>
        </h1>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="rounded-md bg-[#7c3aed] px-7 py-3 text-[11px] font-semibold tracking-[0.22em] text-white uppercase transition hover:bg-[#8f4dff]"
          >
            Booker
          </a>
          <a
            href="#listen"
            className="rounded-md border border-black/25 px-7 py-3 text-[11px] font-semibold tracking-[0.22em] uppercase transition hover:bg-black/5"
          >
            {listen ? `Écouter` : 'Contact'}
          </a>
        </div>

        <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-3 md:max-w-[54%]">
          {poster.stats.map((stat) => (
            <div key={stat.label} className="rounded-sm bg-black/[0.04] px-4 py-4 text-center">
              <div className={`${display} text-4xl leading-none font-bold`}>{stat.value}</div>
              <div className="mt-2 text-[10px] leading-snug tracking-[0.14em] uppercase opacity-70">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 flex gap-3">
          {artist.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={social.platform}
              className="flex h-10 w-10 items-center justify-center rounded-md bg-[#0a0a0a] text-white transition hover:bg-[#7c3aed]"
            >
              <PlatformIcon name={social.platform} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Listen({ artist }: Props) {
  const players = artist.streamingLinks.filter((link) => link.embedUrl);
  const [activePlatform, setActivePlatform] = useState(players[0]?.platform ?? null);
  const active = players.find((link) => link.platform === activePlatform) ?? players[0];
  const otherLinks = artist.streamingLinks.filter((link) => !link.embedUrl);

  return (
    <section id="listen" className="scroll-mt-20 border-t border-white/10 px-4 py-14 md:px-6 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <Eyebrow>Écouter</Eyebrow>
          <Title>{artist.poster.listenTitle}</Title>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/65">{artist.description}</p>
          <div className="mt-7 hidden flex-wrap gap-3 md:flex">
            {artist.streamingLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-white/20 px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-white uppercase transition hover:bg-white hover:text-[#0a0a0a]"
              >
                {link.platform}
              </a>
            ))}
          </div>
        </div>
        {active?.embedUrl && (
          <div>
            {players.length > 1 && (
              <div className="mb-3 grid grid-cols-[1fr_1.45fr_1fr] gap-2 md:flex" role="tablist" aria-label="Plateformes">
                {players.map((link) => (
                  <button
                    key={link.platform}
                    type="button"
                    role="tab"
                    aria-selected={link.platform === active.platform}
                    onClick={() => setActivePlatform(link.platform)}
                    className={`min-w-0 overflow-hidden rounded-md px-2 py-2.5 text-[9px] font-semibold tracking-[0.04em] whitespace-nowrap uppercase transition min-[400px]:text-[10px] min-[400px]:tracking-[0.1em] md:px-5 md:text-[11px] md:tracking-[0.2em] ${
                      link.platform === active.platform
                        ? 'bg-[#7c3aed] text-white'
                        : 'border border-white/20 text-white/80 hover:bg-white/10'
                    }`}
                  >
                    {link.platform}
                  </button>
                ))}
              </div>
            )}
            <div className="space-y-3">
              {(active.embedUrls ?? [active.embedUrl]).map((embedUrl) => (
                <div
                  key={embedUrl}
                  className="overflow-hidden rounded-sm border border-white/10 bg-black/40"
                >
                  <iframe
                    title={active.label}
                    src={embedUrl}
                    width="100%"
                    height={active.embedHeight ?? 352}
                    loading="lazy"
                    allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
                    sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
                    className="block"
                  />
                </div>
              ))}
            </div>
            {otherLinks.length > 0 && (
              <p className="mt-3 text-xs text-white/55">
                Aussi sur{' '}
                {otherLinks.map((link, index) => (
                  <span key={link.platform}>
                    {index > 0 && ', '}
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-white/30 underline-offset-4 transition hover:text-white"
                    >
                      {link.platform}
                    </a>
                  </span>
                ))}
                .
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function About({ artist }: Props) {
  const { poster } = artist;

  return (
    <section id="about" className="scroll-mt-20 border-t border-white/10 px-4 py-14 md:px-6 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
          <Image
            src={poster.aboutImage.src}
            alt={poster.aboutImage.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
            style={{ objectPosition: poster.aboutImage.position ?? 'center' }}
          />
        </div>
        <div>
          <Eyebrow>À propos</Eyebrow>
          <Title>
            Entre modernité
            <br />
            et racines.
          </Title>
          <p className="mt-6 border-l-2 border-[#7c3aed] pl-4 text-lg leading-7 text-white/90">
            « {poster.aboutQuote} »
          </p>
          <div className="mt-6 space-y-4 text-base leading-7 text-white/65">
            {poster.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            {poster.aboutTags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/20 px-4 py-2 text-[11px] font-semibold tracking-[0.2em] uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function References({ artist }: Props) {
  const refs = artist.poster.references;
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  if (!refs || refs.groups.length === 0) return null;

  return (
    <section id="references" className="scroll-mt-20 border-t border-white/10 px-4 py-12 md:px-6 md:py-24">
      <div
        className={`mx-auto grid max-w-7xl gap-8 md:gap-10 ${
          refs.image ? 'lg:grid-cols-[1.2fr_0.8fr] lg:gap-16' : ''
        }`}
      >
        <div>
          <Eyebrow>{refs.eyebrow}</Eyebrow>
          <Title>
            {refs.title.split('\n').map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </Title>
          {refs.intro && (
            <p className="mt-5 max-w-2xl text-sm leading-6 text-white/65 md:mt-6 md:text-base md:leading-7">
              {refs.intro}
            </p>
          )}

          <div className="mt-8 space-y-3 md:mt-10 md:space-y-10">
            {refs.groups.map((group) => {
              const collapsible = group.display === 'list';
              const open = !collapsible || openGroups[group.title] === true;

              return (
                <div key={group.title}>
                  {collapsible ? (
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenGroups((prev) => ({ ...prev, [group.title]: !open }))}
                      className="flex w-full items-center justify-between border-t border-white/15 py-3 text-left md:pointer-events-none md:border-t-0 md:py-0"
                    >
                      <h3 className="!font-[family-name:var(--poster-font-body)] text-[11px] font-semibold tracking-[0.3em] text-[#a78bfa] uppercase">
                        {group.title}
                        <span className="ml-2 text-white/40 md:hidden">({group.items.length})</span>
                      </h3>
                      <span aria-hidden="true" className="text-lg leading-none text-white/60 md:hidden">
                        {open ? '−' : '+'}
                      </span>
                    </button>
                  ) : (
                    <h3 className="!font-[family-name:var(--poster-font-body)] text-[11px] font-semibold tracking-[0.3em] text-[#a78bfa] uppercase">{group.title}</h3>
                  )}

                  {group.display === 'featured' ? (
                    <ul className="mt-3 divide-y divide-white/15 border-y border-white/15 md:mt-4">
                      {group.items.map((item) => (
                        <li key={item.name} className="py-3 md:py-4">
                          <p className={`${display} text-2xl leading-none font-bold uppercase md:text-4xl`}>{item.name}</p>
                          {item.note && <p className="mt-1.5 text-xs text-white/60 md:mt-2 md:text-sm">{item.note}</p>}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className={`mt-1 grid gap-x-8 sm:grid-cols-2 md:mt-4 ${open ? '' : 'hidden md:grid'}`}>
                      {group.items.map((item) => (
                        <li key={item.name} className="border-t border-white/15 py-2.5 md:py-3">
                          <p className="text-sm font-semibold text-white md:text-base">{item.name}</p>
                          {item.note && <p className="mt-0.5 text-xs text-white/55">{item.note}</p>}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        {refs.image && (
          <div className="relative hidden aspect-[4/5] self-start overflow-hidden rounded-sm lg:block">
            <Image
              src={refs.image.src}
              alt={refs.image.alt}
              fill
              sizes="35vw"
              className="object-cover"
              style={{ objectPosition: refs.image.position ?? 'center' }}
            />
          </div>
        )}
      </div>
    </section>
  );
}

function LiveHighlight({ artist }: Props) {
  const live = artist.poster.liveHighlight;
  const [slide, setSlide] = useState(0);
  if (!live) return null;

  // Hauteur / largeur de chaque média : la place est réservée par un padding en %
  // (et non par aspect-ratio / étirement de grille) pour un rendu identique sur tous les navigateurs.
  const flyerRatio = live.flyerRatio ?? 1.25;
  const videoRatio = live.videoRatio ?? 1.3222;
  const columns = `minmax(0, ${(1 / flyerRatio).toFixed(4)}fr) minmax(0, ${(1 / videoRatio).toFixed(4)}fr)`;
  const frame = (ratio: number): React.CSSProperties => ({
    position: 'relative',
    width: '100%',
    height: 0,
    paddingBottom: `${(ratio * 100).toFixed(3)}%`,
  });
  const fill: React.CSSProperties = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' };

  return (
    <section id="live" className="scroll-mt-20 border-t border-white/10 px-4 py-14 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>{live.eyebrow}</Eyebrow>
        <Title>{live.title}</Title>
        <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-white/70 uppercase md:text-sm">
          {live.date}
          {live.venue ? ` · ${live.venue}` : ''}
        </p>

        <div
          onScroll={(event) => {
            const el = event.currentTarget;
            setSlide(el.scrollLeft > (el.scrollWidth - el.clientWidth) / 2 ? 1 : 0);
          }}
          style={{ '--live-cols': columns } as React.CSSProperties}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] md:mx-auto md:mt-10 md:grid md:max-w-3xl md:grid-cols-[var(--live-cols)] md:gap-6 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          <figure className="m-0 w-[80%] shrink-0 snap-center md:w-auto">
            <div style={frame(videoRatio)} className="border border-white/10 bg-black">
              <video
                style={{ ...fill, objectFit: 'cover', display: 'block' }}
                poster={live.videoPoster}
                src={live.videoSrc}
                controls
                playsInline
                preload="metadata"
                aria-label={`${live.title} — ${live.date}`}
              />
            </div>
            <figcaption className="mt-3 text-[10px] font-semibold tracking-[0.26em] text-white/55 uppercase">
              Extrait du live
            </figcaption>
          </figure>

          <figure className="m-0 w-[80%] shrink-0 snap-center md:order-first md:w-auto">
            <div style={frame(flyerRatio)} className="border border-white/10 bg-[#f3ede6]">
              {/* img simple, sans optimiseur ni chargement différé : plus fiable sur Safari iPhone */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={live.flyer.src}
                alt={live.flyer.alt}
                width={1080}
                height={1350}
                decoding="async"
                style={{ ...fill, objectFit: 'cover', display: 'block' }}
              />
            </div>
            <figcaption className="mt-3 text-[10px] font-semibold tracking-[0.26em] text-white/55 uppercase">
              L’affiche
            </figcaption>
          </figure>
        </div>

        <div className="mt-4 flex justify-center gap-2 md:hidden" aria-hidden="true">
          {[0, 1].map((index) => (
            <span
              key={index}
              className={`h-1.5 rounded-full transition-all ${index === slide ? 'w-6 bg-[#7c3aed]' : 'w-1.5 bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Youtube({ artist }: Props) {
  const [slide, setSlide] = useState(0);
  const videos = artist.videos.filter((video) => video.embedId);
  const channel = artist.socials.find((social) => social.platform === 'YouTube');
  if (videos.length === 0) return null;

  return (
    <section id="youtube" className="scroll-mt-20 border-t border-white/10 px-4 py-14 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>YouTube</Eyebrow>
            <Title>{artist.stageName} sur YouTube.</Title>
          </div>
          {channel && (
            <a
              href={channel.url}
              target="_blank"
              rel="noreferrer"
              className="self-start rounded-md border border-white/20 px-6 py-3 text-[11px] font-semibold tracking-[0.22em] uppercase transition hover:bg-white hover:text-[#0a0a0a] md:self-auto"
            >
              Chaîne YouTube
            </a>
          )}
        </div>
        <div
          onScroll={(event) => {
            const el = event.currentTarget;
            setSlide(Math.round((el.scrollLeft / (el.scrollWidth - el.clientWidth || 1)) * (videos.length - 1)));
          }}
          className={`mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] md:mt-10 md:grid md:gap-5 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden ${
            videos.length > 2
              ? 'md:grid-cols-2 lg:grid-cols-3'
              : videos.length > 1
                ? 'md:grid-cols-2'
                : 'mx-auto max-w-4xl'
          }`}
        >
          {videos.map((video) => (
            <article
              key={video.embedId}
              className={`snap-center overflow-hidden rounded-sm border border-white/10 bg-white/[0.03] ${
                videos.length > 1 ? 'w-[86%] shrink-0 md:w-auto' : 'w-full'
              }`}
            >
              <div className="relative aspect-video">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${video.embedId}?rel=0`}
                  title={video.title}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
              <div className="p-5">
                <h3 className={`${display} text-2xl font-bold uppercase`}>{video.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{video.note}</p>
              </div>
            </article>
          ))}
        </div>
        {videos.length > 1 && (
          <div className="mt-4 flex justify-center gap-2 md:hidden" aria-hidden="true">
            {videos.map((video, index) => (
              <span
                key={video.embedId}
                className={`h-1.5 rounded-full transition-all ${index === slide ? 'w-6 bg-[#7c3aed]' : 'w-1.5 bg-white/30'}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function GalleryGrid({
  artist,
  limit,
  mobileLimit,
  onOpen,
}: {
  artist: Artist;
  limit?: number;
  /** Nombre de photos affichées sur mobile (les suivantes sont masquées en dessous de md). */
  mobileLimit?: number;
  onOpen: (index: number) => void;
}) {
  const images = limit ? artist.gallery.slice(0, limit) : artist.gallery;

  return (
    <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
      {images.map((image, index) => (
        <button
          key={image.src}
          type="button"
          onClick={() => onOpen(index)}
          className={`relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-sm bg-white/[0.04] ${
            mobileLimit !== undefined && index >= mobileLimit ? 'hidden md:block' : 'block'
          }`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 33vw, 50vw"
            className="object-cover"
          />
        </button>
      ))}
    </div>
  );
}

function Lightbox({ artist, index, onClose, onChange }: { artist: Artist; index: number | null; onClose: () => void; onChange: (i: number) => void }) {
  const count = artist.gallery.length;

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChange((index + 1) % count);
      if (event.key === 'ArrowLeft') onChange((index - 1 + count) % count);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, count, onClose, onChange]);

  if (index === null) return null;
  const image = artist.gallery[index];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4" onClick={onClose}>
      <button type="button" onClick={onClose} className="absolute top-4 right-4 text-3xl text-white" aria-label="Fermer">×</button>
      <button type="button" onClick={(e) => { e.stopPropagation(); onChange((index - 1 + count) % count); }} className="absolute left-3 text-4xl text-white md:left-8" aria-label="Précédente">‹</button>
      <div className="relative h-[85svh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <Image src={image.src} alt={image.alt} fill sizes="90vw" className="object-contain" />
      </div>
      <button type="button" onClick={(e) => { e.stopPropagation(); onChange((index + 1) % count); }} className="absolute right-3 text-4xl text-white md:right-8" aria-label="Suivante">›</button>
      <a
        href={image.src}
        download={image.src.split('/').pop()}
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-5 flex items-center gap-2 rounded-md border border-white/25 px-5 py-2.5 text-[11px] font-semibold tracking-[0.22em] text-white uppercase transition hover:bg-white hover:text-[#0a0a0a]"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14" />
        </svg>
        Télécharger
      </a>
    </div>
  );
}

function Gallery({ artist }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="gallery" className="scroll-mt-20 border-t border-white/10 px-4 py-14 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div>
          <Eyebrow>Galerie</Eyebrow>
          <Title>Univers visuel</Title>
        </div>
        <GalleryGrid artist={artist} limit={6} mobileLimit={4} onOpen={setOpen} />
        <div className="mt-8 flex justify-center">
          <Link
            href="/gallery"
            className="rounded-md border border-white/20 px-8 py-3.5 text-[11px] font-semibold tracking-[0.22em] uppercase transition hover:bg-white hover:text-[#0a0a0a]"
          >
            Voir toute la galerie
          </Link>
        </div>
      </div>
      <Lightbox artist={artist} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  );
}

function Contact({ artist }: Props) {
  const cards = [
    { label: 'Email', value: artist.bookingEmail, href: `mailto:${artist.bookingEmail}` },
    ...artist.socials.slice(0, 1).map((social) => ({ label: social.platform, value: social.handle, href: social.url })),
  ];

  return (
    <section id="contact" className="scroll-mt-20 border-t border-white/10 px-4 py-14 md:px-6 md:py-24">
      <div
        className={`mx-auto grid max-w-7xl gap-10 ${
          artist.poster.contactImage ? 'lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16' : ''
        }`}
      >
        <div>
          <Eyebrow>Contact</Eyebrow>
          <Title>Booking & contact.</Title>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/65">
            Pour un concert, une première partie, un événement ou une demande média, contactez {artist.stageName}.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {cards.map((card) => (
              <a
                key={card.label}
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="rounded-sm border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#7c3aed]"
              >
                <div className="text-[11px] font-semibold tracking-[0.28em] text-[#a78bfa] uppercase">{card.label}</div>
                <div className={`${display} mt-3 text-2xl font-bold break-words`}>{card.value}</div>
              </a>
            ))}
          </div>
        </div>
        {artist.poster.contactImage && (
          <div className="relative aspect-square overflow-hidden rounded-sm">
            <Image
              src={artist.poster.contactImage.src}
              alt={artist.poster.contactImage.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              style={{ objectPosition: artist.poster.contactImage.position ?? 'center' }}
            />
          </div>
        )}
      </div>
    </section>
  );
}

function Footer({ artist, prefix = false }: Props & { prefix?: boolean }) {
  const href = (h: string) => (prefix ? `/${h}` : h);

  return (
    <footer className="border-t border-white/10 px-4 py-12 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Link href="/" className={`${display} text-3xl font-bold tracking-[0.12em] uppercase`}>
              {artist.stageName}
            </Link>
            <p className="mt-2 text-xs tracking-[0.2em] text-white/60 uppercase">
              {artist.category} • {artist.genre}
            </p>
          </div>

          <nav aria-label="Navigation du pied de page">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[11px] font-medium tracking-[0.22em] text-white/70 uppercase">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={href(item.href)} className="transition hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex flex-wrap gap-3" aria-label="Réseaux et plateformes">
            {artist.socials.map((social) => (
              <li key={social.platform}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${artist.stageName} sur ${social.platform}`}
                  title={social.platform}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20 transition hover:bg-white hover:text-[#0a0a0a]"
                >
                  <PlatformIcon name={social.platform} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {artist.stageName}. Tous droits réservés.
          </p>
          <p>
            <a
              href="https://www.presskit.fr/artiste"
              target="_blank"
              rel="noopener"
              className="underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white"
            >
              Presskit Artiste by Presskit for You
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function PosterHomePage({ artist }: Props) {
  return (
    <Shell>
      <Header artist={artist} />
      <Hero artist={artist} />
      <main>
        <Listen artist={artist} />
        <About artist={artist} />
        <References artist={artist} />
        <LiveHighlight artist={artist} />
        <Youtube artist={artist} />
        <Gallery artist={artist} />
        <Contact artist={artist} />
      </main>
      <Footer artist={artist} />
    </Shell>
  );
}

export function PosterGalleryPage({ artist }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Shell>
      <Header artist={artist} prefix />
      <main className="px-4 pt-[calc(69px+3rem)] pb-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <Eyebrow>Galerie</Eyebrow>
          <Title>{artist.stageName} en images.</Title>
          <GalleryGrid artist={artist} onOpen={setOpen} />
        </div>
      </main>
      <Footer artist={artist} prefix />
      <Lightbox artist={artist} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </Shell>
  );
}

export function PosterListenPage({ artist }: Props) {
  return (
    <Shell>
      <Header artist={artist} prefix />
      <main className="pt-[69px]">
        <Listen artist={artist} />
      </main>
      <Footer artist={artist} prefix />
    </Shell>
  );
}
