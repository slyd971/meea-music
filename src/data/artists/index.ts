import { meeaArtist } from '@/data/artists/meea';
import type { Artist } from '@/types/artist';

export const artists: Artist[] = [meeaArtist];

export function getArtists(): Artist[] {
  return [...artists];
}

export function getArtistBySlug(slug?: string | null): Artist | null {
  if (!slug) return null;
  const normalized = slug.trim().toLowerCase();
  return artists.find((artist) => artist.slug === normalized) ?? null;
}
