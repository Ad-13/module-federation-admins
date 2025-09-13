import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'adminHub',
      filename: "remoteEntry.js",
      remotes: {
        remoteAdminA: {
          type: "module",
          name: "remoteAdminA",
          entry: "http://localhost:5001/remoteEntry.js",
          shareScope: "default"
        },
        remoteAdminB: {
          type: "module",
          name: "remoteAdminB",
          entry: "http://localhost:5002/remoteEntry.js",
          shareScope: "default"
        }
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
  server: { port: 5173 },
  build: {
    modulePreload: false,
  },
})

