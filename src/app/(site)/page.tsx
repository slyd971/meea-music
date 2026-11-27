import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PosterHomePage } from '@/components/poster-kit';
import { buildArtistMetadata, buildArtistJsonLd } from '@/lib/seo';
import { resolveArtist } from '@/lib/airtable';
import { getRequestedArtistSlug, getRequiredRequestArtist, type ArtistSearchParams } from '@/lib/artists';

type PageProps = { searchParams?: Promise<ArtistSearchParams> };

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const base = await getRequiredRequestArtist(getRequestedArtistSlug(await searchParams));
  return buildArtistMetadata(base, '/');
}

export default async function HomePage({ searchParams }: PageProps) {
  const base = await getRequiredRequestArtist(getRequestedArtistSlug(await searchParams));
  const artist = await resolveArtist(base.slug);
  if (!artist.poster) notFound();
  const jsonLd = buildArtistJsonLd(artist);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PosterHomePage artist={{ ...artist, poster: artist.poster }} />
    </>
  );
}
