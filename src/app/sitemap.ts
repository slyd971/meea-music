import type { MetadataRoute } from 'next';
import { buildArtistSitemapEntries } from '@/lib/seo';
import { resolveRequestArtist } from '@/lib/artists';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const artist = await resolveRequestArtist();
  return artist ? buildArtistSitemapEntries(artist) : [];
}
