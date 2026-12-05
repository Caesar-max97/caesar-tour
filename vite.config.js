import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Caesar Tour',
        theme_color: '#0f3d24',
        background_color: '#faf6ec',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        navigateFallback: 'index.html',
        runtimeCaching: [
          {
            urlPattern: ({ url, request }) =>
              url.protocol === 'https:' &&
              url.hostname.endsWith('.supabase.co') &&
              !url.pathname.startsWith('/auth/v1/') &&
              !request.headers.has('Authorization') &&
              /^\/rest\/v1\/(?:attractions|lgas|attraction_categories|attraction_images)\/?$/.test(
                url.pathname
              ),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'caesar-api',
              networkTimeoutSeconds: 5,
              cacheableResponse: {
                statuses: [0, 200],
              },
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 7 * 24 * 60 * 60,
              },
            },
          },
          {
            urlPattern: ({ url, request }) =>
              url.protocol === 'https:' &&
              url.hostname.endsWith('.supabase.co') &&
              !url.pathname.startsWith('/auth/v1/') &&
              !request.headers.has('Authorization') &&
              url.pathname.startsWith('/storage/v1/object/public/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'caesar-images',
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 30 * 24 * 60 * 60,
              },
            },
          },
        ],
      },
    }),
  ],
})