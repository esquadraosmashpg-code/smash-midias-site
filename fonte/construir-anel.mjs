// Gera assets/js/anel-3d.js a partir de fonte/anel-3d.src.js com o Vite (Rolldown) e o three.
// Uso: node fonte/construir-anel.mjs <pasta node_modules que tenha vite e three>
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
const nm = process.argv[2];
const req = createRequire(path.join(nm, 'x.js'));
const { build } = await import(pathToFileURL(req.resolve('vite')).href);
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
await build({
  configFile: false, logLevel: 'warn', root: raiz,
  resolve: { alias: { three: path.join(nm, 'three/build/three.module.js') } },
  build: {
    outDir: path.join(raiz, 'assets/js'), emptyOutDir: false, minify: true, copyPublicDir: false,
    lib: { entry: path.join(raiz, 'fonte/anel-3d.src.js'), formats: ['es'], fileName: () => 'anel-3d.js' },
  },
});
console.log('ok');
