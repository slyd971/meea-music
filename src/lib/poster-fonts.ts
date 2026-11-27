import localFont from 'next/font/local';

export const posterDisplay = localFont({
  src: '../app/fonts/barlow-condensed-bold.ttf',
  weight: '700',
  style: 'normal',
  display: 'swap',
  variable: '--poster-font-display',
});

export const posterBody = localFont({
  src: [
    { path: '../app/fonts/dm-sans-regular.ttf', weight: '400', style: 'normal' },
    { path: '../app/fonts/dm-sans-medium.ttf', weight: '500', style: 'normal' },
    { path: '../app/fonts/dm-sans-semibold.ttf', weight: '600', style: 'normal' },
    { path: '../app/fonts/dm-sans-bold.ttf', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--poster-font-body',
});
