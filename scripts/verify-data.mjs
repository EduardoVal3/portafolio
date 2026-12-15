import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

// 1. Verificar existencia de todos los plates 2K y CV descargable
const requiredFiles = [
  'assets/plates/hero-landscape-plate.png',
  'assets/plates/hero-landscape-dusk.png',
  'assets/plates/hero-landscape-desktop-day.png',
  'assets/plates/hero-landscape-desktop-dusk.png',
  'assets/plates/linen-texture.png',
  'public/CV_Elmer_Valenzuela_.pdf',
  'src/fonts/dai-banna-sil-700-latin.woff2',
  'src/fonts/hanken-grotesk-latin.woff2',
];

for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  assert.ok(fs.existsSync(full), `Missing required asset: ${rel}`);
}

// 2. Verificar que no se incluyó el teléfono personal ni textos prohibidos en el código fuente
const srcFiles = [
  'src/data/portfolio.ts',
  'src/App.tsx',
  'src/components/HeroMirador.tsx',
  'src/components/LivingHeroStage.tsx',
  'src/components/ProjectDossier.tsx',
  'src/components/ArchitectureModal.tsx',
];

for (const rel of srcFiles) {
  const content = fs.readFileSync(path.join(root, rel), 'utf8');
  assert.ok(!content.includes('3251-1540'), `Personal phone leaked into ${rel}`);
  assert.ok(!content.includes('fonts.googleapis.com'), `External Google Fonts URL leaked into ${rel}`);
}

// 3. Verificar pares ES/EN no vacíos en src/data/portfolio.ts
const dataSrc = fs.readFileSync(path.join(root, 'src/data/portfolio.ts'), 'utf8');
const esMatches = dataSrc.match(/\bes:\s*['"`]/g) ?? [];
const enMatches = dataSrc.match(/\ben:\s*['"`]/g) ?? [];
assert.ok(esMatches.length >= 30, `Expected rich ES copy, found ${esMatches.length}`);
assert.equal(
  esMatches.length,
  enMatches.length,
  `Bilingual mismatch: ${esMatches.length} ES strings vs ${enMatches.length} EN strings`
);

console.log(
  `OK: ${requiredFiles.length} assets verified, ${esMatches.length} ES/EN bilingual pairs balanced, privacy & self-hosted font guards passed.`
);
