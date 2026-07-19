import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Career Tribe',
    short_name: 'Career Tribe',
    description: 'Empowering careers through innovation and community.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#FFBF23',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
