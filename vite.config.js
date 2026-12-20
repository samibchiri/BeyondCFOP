// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// export default defineConfig({
//   plugins: [react()],
//   base: '/BeyondCFOP/',
// })


import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',

      manifest: {
        name: "Beyond CFOP",
        short_name: "Beyond CFOP",
        description: "Rubik's Cube training application",
        theme_color: "#191a1c",
        background_color: "#191a1c",
        display: "standalone",

        start_url: "/BeyondCFOP/",
        scope: "/BeyondCFOP/",

        icons: [
          {
            src: "/BeyondCFOP/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "/BeyondCFOP/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png"
          }
        ]
      }
    })
  ],

  base: '/BeyondCFOP/',
})
