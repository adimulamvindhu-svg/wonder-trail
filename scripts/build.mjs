import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const assetsDir = path.join(dist, 'assets');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(assetsDir, { recursive: true });

// Copy public assets (generated illustrations, etc.)
const publicDir = path.join(root, 'public');
if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, dist, { recursive: true });
}

await esbuild.build({
  entryPoints: [path.join(root, 'src/main.jsx')],
  bundle: true,
  minify: true,
  sourcemap: false,
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  outfile: path.join(assetsDir, 'app.js'),
  loader: {
    '.jsx': 'jsx',
    '.js': 'jsx',
    '.svg': 'dataurl',
    '.png': 'file',
    '.jpg': 'file',
  },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
});

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Wonder Trail — a cheerful, kid-safe general knowledge learning game for children under 10." />
    <title>Wonder Trail • Play &amp; Learn!</title>
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='30' fill='%23FFB800'/%3E%3Ctext x='32' y='44' font-size='34' text-anchor='middle'%3E%E2%AD%90%3C/text%3E%3C/svg%3E" />
    <link rel="stylesheet" href="./assets/app.css" />
  </head>
  <body>
    <div id="root"></div>
    <script src="./assets/app.js"></script>
  </body>
</html>
`;

fs.writeFileSync(path.join(dist, 'index.html'), html, 'utf8');
console.log('Wonder Trail built cleanly into dist/');
