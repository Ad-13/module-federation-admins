import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'remoteAdminA',
      filename: 'remoteEntry.js',
      exposes: {
        './AdminAApp': './src/mf-bootstrap.tsx',
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: "19.1.1",
          shareScope: "default"
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "19.1.1",
          shareScope: "default"
        },
        "react-router-dom": {
          singleton: true,
          requiredVersion: "7.8.2",
          shareScope: "default"
        }
      }
    })
  ],
  server: {
    origin: "http://localhost:5001",
    port: 5001,
    cors: true
  },
  build: {
    modulePreload: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
      },
    },
  },
})

