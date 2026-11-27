import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PosterListenPage } from '@/components/poster-kit';
import { buildArtistMetadata } from '@/lib/seo';
import { resolveArtist } from '@/lib/airtable';
import { getRequestedArtistSlug, getRequiredRequestArtist, type ArtistSearchParams } from '@/lib/artists';

type PageProps = { searchParams?: Promise<ArtistSearchParams> };

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const base = await getRequiredRequestArtist(getRequestedArtistSlug(await searchParams));
  return buildArtistMetadata(base, '/listen');
}

export default async function ListenPage({ searchParams }: PageProps) {
  const base = await getRequiredRequestArtist(getRequestedArtistSlug(await searchParams));
  const artist = await resolveArtist(base.slug);
  if (!artist.poster) notFound();
  return <PosterListenPage artist={{ ...artist, poster: artist.poster }} />;
}
