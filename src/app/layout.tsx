import type { Metadata, Viewport } from 'next';
import './globals.css';
import { resolveRequestArtist } from '@/lib/artists';

export async function generateMetadata(): Promise<Metadata> {
  const artist = await resolveRequestArtist();
  if (!artist) return {};

  const hostname = artist.domain ?? artist.vercelSubdomain;

  return {
    metadataBase: new URL(`https://${hostname}`),
    title: {
      default: artist.seo.title,
      template: '%s',
    },
    description: artist.seo.description,
  };
}

export const viewport: Viewport = {
  themeColor: '#080808',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
