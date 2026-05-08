import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * 📚 O QUE É O VITE?
 * Vite é um bundler/dev server ULTRARRÁPIDO para projetos web modernos.
 * 
 * Diferente do Webpack (antigo), o Vite:
 * 1. Usa ES Modules nativos do navegador (sem bundling em dev)
 * 2. Hot Module Replacement (HMR) instantâneo
 * 3. Build otimizado com Rollup para produção
 * 
 * O proxy abaixo redireciona chamadas /api para o backend,
 * evitando problemas de CORS durante o desenvolvimento.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});
