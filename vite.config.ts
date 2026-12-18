import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite'

const studioPaths = ['/studio', '/studio/privacidade', '/studio/termos']

// Match GitHub Pages directory URLs before Vite falls back to the portfolio.
function studioRoutes(server: ViteDevServer | PreviewServer) {
  server.middlewares.use((req, _res, next) => {
    const url = new URL(req.url ?? '/', 'http://localhost')
    if (studioPaths.includes(url.pathname)) req.url = url.pathname + '/index.html' + url.search
    next()
  })
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    { name: 'studio-routes', configureServer: studioRoutes, configurePreviewServer: studioRoutes },
  ],
  build: {
    rolldownOptions: {
      input: ['index.html', ...studioPaths.map(path => path.slice(1) + '/index.html')],
    },
  },
})
