import {defineConfig} from 'vite';
export default defineConfig(({mode})=>({
  base:'./',
  build:{target:'es2020',cssCodeSplit:false,chunkSizeWarningLimit:mode==='portable'?1500:920,modulePreload:false,
    rollupOptions:{output:{inlineDynamicImports:mode==='portable'}}},
  server:{fs:{deny:['.cache/**','**/.cache/**','**/.git/**','**/.env*','**/*.zip','**/*.gguf']}}
}));
