# MEEA — Press kit

Press kit officiel de MEEA, artiste guadeloupéenne (pop, R&B, sonorités urbaines et influences caribéennes). Next.js 16.

## Développement local

```bash
npm install
npm run dev
```

Puis ouvrir `http://localhost:3000`.

## Structure

- `src/data/artists/meea.ts` : contenu de l'artiste (bio, galerie, liens streaming, contact, bloc `poster` du design)
- `src/components/poster-kit.tsx` : pages d'accueil, galerie et écoute
- `src/lib/artists.ts` : résolution de l'artiste (domaine, `?artist=` en local, `PRESS_KIT_ARTIST_SLUG`)
- `src/lib/seo` : metadata, sitemap et robots
- `public/meea` : photos

## Déploiement

Variable d'environnement optionnelle sur Vercel : `PRESS_KIT_ARTIST_SLUG=meea` (utile pour les URLs de preview qui ne correspondent pas au domaine configuré).
