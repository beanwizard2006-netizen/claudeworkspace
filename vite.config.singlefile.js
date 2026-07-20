import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Produces ONE self-contained index.html (JS, CSS and fonts inlined as
// base64) under dist-single/. This is the artifact the Streamlit wrapper
// embeds, so the whole prototype ships as a single file with no external
// asset requests — which is what lets it run inside a components.html iframe
// on Streamlit Community Cloud.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: {
    outDir: 'dist-single',
    chunkSizeWarningLimit: 6000,
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
    rollupOptions: {
      output: { inlineDynamicImports: true },
    },
  },
})
