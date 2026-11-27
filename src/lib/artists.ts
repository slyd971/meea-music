import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { getArtistBySlug, getArtists } from '@/data/artists';
import type { Artist } from '@/types/artist';
import { isLocalHostname, matchesHostname, normalizeHostname } from '@/lib/domains';

export type ArtistSearchParams = { artist?: string; client?: string };

export const defaultArtistSlug = 'meea';
const deploymentArtistEnvKeys = [
  'PRESS_KIT_ARTIST_SLUG',
  'PRESS_KIT_CLIENT_SLUG',
  'CLIENT_SLUG',
] as const;

export function getRequestedArtistSlug(searchParams?: ArtistSearchParams | null) {
  return searchParams?.artist ?? searchParams?.client ?? null;
}

export function getDefaultArtist(): Artist {
  const localSlug = process.env.LOCAL_PRESS_KIT_ARTIST_SLUG?.trim().toLowerCase();
  const artist = getArtistBySlug(localSlug || defaultArtistSlug);

  if (!artist) {
    throw new Error(`Default artist "${localSlug || defaultArtistSlug}" is not registered.`);
  }

  return artist;
}

export function getArtistByHost(hostname?: string | null): Artist | null {
  const host = normalizeHostname(hostname);
  if (!host) return null;

  return (
    getArtists().find((artist) =>
      [artist.domain, artist.vercelSubdomain].some((configured) => matchesHostname(host, configured))
    ) ?? null
  );
}

export function getDeploymentArtistSlug() {
  for (const key of deploymentArtistEnvKeys) {
    const slug = process.env[key]?.trim().toLowerCase();
    if (slug) return slug;
  }
  return null;
}

async function getRequestHostname() {
  const requestHeaders = await headers();
  return normalizeHostname(requestHeaders.get('x-forwarded-host') ?? requestHeaders.get('host'));
}

/**
 * Local requests: ?artist= → host → default artist.
 * Public requests: host → deployment slug from env → nothing (404).
 * The public resolver ignores ?artist= so one artist URL never renders another artist.
 */
export async function resolveRequestArtist(slug?: string | null): Promise<Artist | null> {
  const hostname = await getRequestHostname();
  const isLocal = isLocalHostname(hostname);

  return (
    (isLocal ? getArtistBySlug(slug) : null) ??
    getArtistByHost(hostname) ??
    (!isLocal ? getArtistBySlug(getDeploymentArtistSlug()) : null) ??
    (isLocal ? getDefaultArtist() : null)
  );
}

export async function getRequiredRequestArtist(slug?: string | null): Promise<Artist> {
  const artist = await resolveRequestArtist(slug);
  if (!artist) notFound();
  return artist;
}
