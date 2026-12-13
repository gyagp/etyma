import { copyFileSync, cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Copy built static bundle from dist/ into the repository root for zero-build GitHub Pages.
// Keeps source files intact while exposing index.html, 404.html, .nojekyll, assets/, images/, data/, pronunciation/, favicon.svg at repo root.
const distDir = 'dist';
const builtHtmlPath = existsSync(join(distDir, 'src', 'index.html'))
  ? join(distDir, 'src', 'index.html')
  : join(distDir, 'index.html');

if (!existsSync(builtHtmlPath)) {
  throw new Error('Built index.html not found in dist/. Run vite build first.');
}

// Normalize relative paths if Vite emitted dist/src/index.html (which uses ../assets/ instead of ./assets/)
let html = readFileSync(builtHtmlPath, 'utf8');
if (builtHtmlPath.endsWith(join('src', 'index.html'))) {
  html = html.replace(/(src|href)="\.\.\//g, '$1="./');
  writeFileSync(join(distDir, 'index.html'), html);
  rmSync(join(distDir, 'src'), { recursive: true, force: true });
}

for (const dir of ['assets', 'images', 'data', 'pronunciation']) {
  const src = join(distDir, dir);
  if (existsSync(src)) {
    rmSync(dir, { recursive: true, force: true });
    cpSync(src, dir, { recursive: true });
  }
}

if (existsSync(join(distDir, 'favicon.svg'))) {
  copyFileSync(join(distDir, 'favicon.svg'), 'favicon.svg');
}

writeFileSync('index.html', html);
writeFileSync('404.html', html);
writeFileSync('.nojekyll', '');
console.log('Published prebuilt static site into repository root.');
