import type { MetadataRoute } from 'next';
import { resolveRequestArtist } from '@/lib/artists';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const artist = await resolveRequestArtist();

  if (!artist) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  const host = artist.domain ?? artist.vercelSubdomain;

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `https://${host}/sitemap.xml`,
    host,
  };
}
