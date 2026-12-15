export type ArtistCategory = 'Singer' | 'DJ' | 'Producer' | 'Live Performer';

export type ArtistMediaAsset = {
  src: string;
  alt: string;
};

export type ArtistGalleryImage = ArtistMediaAsset & {
  caption: string;
  /** Affichée uniquement dans la page galerie, pas dans l’aperçu de l’accueil. */
  galleryOnly?: boolean;
};

export type ArtistSocialLink = {
  platform: 'Instagram' | 'TikTok' | 'YouTube' | 'Spotify' | 'Apple Music' | 'SoundCloud' | 'LinkedIn';
  handle: string;
  url: string;
};

export type ArtistStreamingLink = {
  platform: 'Spotify' | 'Apple Music' | 'Deezer' | 'YouTube Music' | 'SoundCloud';
  url: string;
  label: string;
  embedUrl?: string;
  /** Plusieurs lecteurs intégrés empilés (ex. Apple Music : un embed par titre). */
  embedUrls?: string[];
  /** Hauteur du lecteur intégré, en px (352 par défaut). */
  embedHeight?: number;
};

export type ArtistContactPoint = {
  name: string;
  email: string;
  phone?: string;
  role: string;
};

export type ArtistHighlight = {
  label: string;
  value: string;
  detail: string;
};

export type ArtistPressQuote = {
  source: string;
  quote: string;
  kind: string;
};

export type ArtistVideo = {
  title: string;
  note: string;
  embedId?: string;
  cover: string;
};

export type ArtistSeo = {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogImageAlt?: string;
  pages?: {
    gallery?: { title: string; description: string };
    listen?: { title: string; description: string };
  };
};

export type ArtistDomainConfig = {
  domain: string | null;
  vercelSubdomain: string;
};

export type ArtistReferenceItem = {
  name: string;
  note?: string;
};

export type ArtistReferenceGroup = {
  title: string;
  /** « featured » : lignes en grand (scènes clés) ; « list » : liste compacte sur deux colonnes. */
  display: 'featured' | 'list';
  items: ArtistReferenceItem[];
};

export type ArtistReferences = {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: ArtistMediaAsset & { position?: string };
  groups: ArtistReferenceGroup[];
};

export type ArtistLiveHighlight = {
  eyebrow: string;
  title: string;
  date: string;
  venue?: string;
  flyer: ArtistMediaAsset;
  videoSrc: string;
  videoPoster: string;
  /** Hauteur / largeur du flyer (ex. 1350/1080), pour réserver la place avant chargement. */
  flyerRatio?: number;
  /** Hauteur / largeur de la vidéo (ex. 952/720). */
  videoRatio?: number;
};

export type ArtistPosterConfig = {
  references?: ArtistReferences;
  liveHighlight?: ArtistLiveHighlight;
  /** Sous-titre du hero, sous le nom de scène. */
  accent: string;
  /** Fond clair uni du hero (hex). */
  backdrop: string;
  heroImage: ArtistMediaAsset & { position?: string };
  stats: { value: string; label: string }[];
  aboutQuote: string;
  aboutParagraphs: string[];
  aboutTags: string[];
  aboutImage: ArtistMediaAsset & { position?: string };
  listenTitle: string;
  contactImage?: ArtistMediaAsset & { position?: string };
};

export type Artist = ArtistDomainConfig & {
  /** Présentation « poster » (codes visuels des press kits DJ) ; sans ce champ, présentation singer classique. */
  poster?: ArtistPosterConfig;
  slug: string;
  name: string;
  stageName: string;
  tagline: string;
  city: string;
  country: string;
  category: ArtistCategory;
  genre: string;
  description: string;
  shortBio: string;
  longBio: string;
  heroImage: ArtistMediaAsset;
  gallery: ArtistGalleryImage[];
  socials: ArtistSocialLink[];
  streamingLinks: ArtistStreamingLink[];
  bookingEmail: string;
  managementContact: ArtistContactPoint | null;
  pressContact: ArtistContactPoint | null;
  highlights: ArtistHighlight[];
  pressQuotes: ArtistPressQuote[];
  videos: ArtistVideo[];
  seo: ArtistSeo;
};
