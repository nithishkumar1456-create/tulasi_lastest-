import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

const rootDir = import.meta.dirname;

function copyDirSync(src: string, dst: string): void {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcEntry = path.join(src, entry.name);
    const dstEntry = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcEntry, dstEntry);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcEntry, dstEntry);
    }
  }
}

export default defineConfig(() => {
  return {
    base: process.env.VITE_BASE_PATH || './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-static-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(rootDir, 'dist');
          if (!fs.existsSync(distDir)) return;

          const foldersToCopy = [
            ['css', 'css'],
            ['js', 'js'],
            ['assets', 'assets'],
            ['src/assets', 'src/assets'],
          ];

          for (const [srcRel, dstRel] of foldersToCopy) {
            const srcPath = path.resolve(rootDir, srcRel);
            const dstPath = path.resolve(distDir, dstRel);
            if (fs.existsSync(srcPath)) {
              copyDirSync(srcPath, dstPath);
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, './src'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
