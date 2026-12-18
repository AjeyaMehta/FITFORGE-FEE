import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import productsApi, { products } from './api/products.js'

function registerProductsApi(server) {
  server.middlewares.use((request, response, next) => {
    const path = request.url.split('?')[0]
    if (path !== '/api/products') return next()
    productsApi(request, response)
  })
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'fitforge-products',
      configureServer: registerProductsApi,
      configurePreviewServer: registerProductsApi,
      generateBundle() {
        // Static hosts can serve the same catalogue at the same URL.
        this.emitFile({
          type: 'asset',
          fileName: 'api/products',
          source: JSON.stringify(products),
        })
      },
    },
  ],
})
