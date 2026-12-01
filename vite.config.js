import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: {
    jsx: 'automatic',
  },
  // Porta fixa: o monolito só libera o CORS para http://localhost:5173.
  server: { port: 5173, strictPort: true },
});
