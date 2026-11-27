import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PosterGalleryPage } from '@/components/poster-kit';
import { buildArtistMetadata } from '@/lib/seo';
import { resolveArtist } from '@/lib/airtable';
import { getRequestedArtistSlug, getRequiredRequestArtist, type ArtistSearchParams } from '@/lib/artists';

type PageProps = { searchParams?: Promise<ArtistSearchParams> };

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const base = await getRequiredRequestArtist(getRequestedArtistSlug(await searchParams));
  return buildArtistMetadata(base, '/gallery');
}

export default async function GalleryPage({ searchParams }: PageProps) {
  const base = await getRequiredRequestArtist(getRequestedArtistSlug(await searchParams));
  const artist = await resolveArtist(base.slug);
  if (!artist.poster) notFound();
  return <PosterGalleryPage artist={{ ...artist, poster: artist.poster }} />;
}
