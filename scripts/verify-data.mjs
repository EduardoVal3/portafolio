import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

// 1. Verificar existencia de todos los plates maestros, capas WebP del hero y CV descargable
const requiredFiles = [
  'assets/plates/hero-landscape-plate.png',
  'assets/plates/hero-landscape-dusk.png',
  'assets/plates/hero-landscape-desktop-day.png',
  'assets/plates/hero-landscape-desktop-dusk.png',
  'assets/plates/linen-texture.png',
  'assets/plates/hero/desktop-day-back.webp',
  'assets/plates/hero/desktop-day-front.webp',
  'assets/plates/hero/desktop-dusk-back.webp',
  'assets/plates/hero/desktop-dusk-front.webp',
  'assets/plates/hero/desktop-mattes.webp',
  'assets/plates/hero/desktop-life.webp',
  'assets/plates/hero/mobile-day-back.webp',
  'assets/plates/hero/mobile-day-front.webp',
  'assets/plates/hero/mobile-dusk-back.webp',
  'assets/plates/hero/mobile-dusk-front.webp',
  'assets/plates/hero/mobile-mattes.webp',
  'assets/plates/hero/mobile-life.webp',
  'assets/plates/hero/clouds.webp',
  'public/CV_Elmer_Valenzuela_.pdf',
  'public/projects/rutauv.jpg',
  'public/projects/grammalab.jpg',
  'public/projects/aethelgard.jpg',
  'src/fonts/dai-banna-sil-700-latin.woff2',
  'src/fonts/hanken-grotesk-latin.woff2',
];

for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  assert.ok(fs.existsSync(full), `Missing required asset: ${rel}`);
}

// 2. Verificar privacidad (sin teléfono personal), fuentes locales y reglas estrictas de contenido
const auditedFiles = [
  'PRODUCT.md',
  'index.html',
  'src/data/portfolio.ts',
  'src/App.tsx',
  'src/components/HeroMirador.tsx',
  'src/components/LivingHeroStage.tsx',
  'src/components/ProjectDossier.tsx',
  'src/components/ArchitectureModal.tsx',
];

const phonePattern = /\+504|\b[3789]\d{3}[-\s]\d{4}\b/;
const forbiddenPatterns = [
  /desarrollo asistido por ia/i,
  /ai-assisted/i,
  /agentes de ia/i,
  /\bai agents\b/i,
  /isc-305/i,
  /costo cero/i,
  /zero-cost/i,
  /esports platform/i,
  /ingl[eé]s\s*\(a2\)/i,
  /english\s*\(a2\)/i,
];

for (const rel of auditedFiles) {
  const content = fs.readFileSync(path.join(root, rel), 'utf8');
  assert.ok(!phonePattern.test(content), `Personal phone pattern leaked into ${rel}`);
  assert.ok(!content.includes('fonts.googleapis.com'), `External Google Fonts URL leaked into ${rel}`);
  for (const pattern of forbiddenPatterns) {
    assert.ok(!pattern.test(content), `Forbidden content (${pattern}) found in ${rel}`);
  }
}

// 3. Verificar pares ES/EN balanceados, 4 proyectos auditados, demos en vivo e Inglés B1
const dataSrc = fs.readFileSync(path.join(root, 'src/data/portfolio.ts'), 'utf8');
const esMatches = dataSrc.match(/\bes:\s*['"`]/g) ?? [];
const enMatches = dataSrc.match(/\ben:\s*['"`]/g) ?? [];
assert.ok(esMatches.length >= 60, `Expected rich ES copy, found ${esMatches.length}`);
assert.equal(
  esMatches.length,
  enMatches.length,
  `Bilingual mismatch: ${esMatches.length} ES strings vs ${enMatches.length} EN strings`
);

for (const requiredToken of [
  "id: 'rutauv'",
  "id: 'grammalab'",
  "id: 'aethelgard'",
  "id: 'dw-esports'",
  'https://rutauv.pages.dev',
  'https://grammalab.pages.dev',
  'https://aethelgardrpg.pages.dev',
  'https://github.com/EduardoVal3/grammalab',
  'https://github.com/EduardoVal3/aventura-web-criaturas',
  'https://github.com/EduardoVal3/esports-data-warehouse-bi',
  'Inglés (B1)',
  'English (B1)',
]) {
  assert.ok(dataSrc.includes(requiredToken), `Missing expected portfolio data entry: ${requiredToken}`);
}

// 4. Autocomprobación matemática de homografía 3×3 (mapeo exacto de esquinas de pantalla del portátil -> [0,1]²)
function verifyHomography(quad) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = quad;
  const dx1 = x1 - x2, dy1 = y1 - y2;
  const dx2 = x3 - x2, dy2 = y3 - y2;
  const sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det;
  const h = (dx1 * sy - sx * dy1) / det;
  const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, c = x0;
  const d = y1 - y0 + g * y1, e = y3 - y0 + h * y3, f = y0;
  const m = [
    e - f * h, f * g - d, d * h - e * g,
    c * h - b, a - c * g, b * g - a * h,
    b * f - c * e, c * d - a * f, a * e - b * d,
  ];
  const expected = [[0, 0], [1, 0], [1, 1], [0, 1]];
  quad.forEach(([px, py], i) => {
    const ux = m[0] * px + m[3] * py + m[6];
    const uy = m[1] * px + m[4] * py + m[7];
    const uw = m[2] * px + m[5] * py + m[8];
    assert.ok(Math.abs(ux / uw - expected[i][0]) < 1e-5, `Homography X corner ${i} failed`);
    assert.ok(Math.abs(uy / uw - expected[i][1]) < 1e-5, `Homography Y corner ${i} failed`);
  });
}

verifyHomography([[0.8285, 0.7435], [0.9015, 0.7185], [0.9145, 0.8095], [0.8415, 0.8400]]);
verifyHomography([[0.646, 0.720], [0.799, 0.697], [0.822, 0.780], [0.672, 0.811]]);

// 5. Guardas de rendimiento del hero WebGL2 y compositor CSS (evita regresiones de lag)
const cssSrc = fs.readFileSync(path.join(root, 'src/styles/index.css'), 'utf8');
assert.ok(!cssSrc.includes('feTurbulence'), 'SVG feTurbulence filter regressed into src/styles/index.css');
const stageSrc = fs.readFileSync(path.join(root, 'src/components/LivingHeroStage.tsx'), 'utf8');
assert.ok(stageSrc.includes('<picture>'), 'Single <picture> LCP fallback missing in LivingHeroStage.tsx');
assert.ok(stageSrc.includes('texSubImage2D'), 'GPU texSubImage2D upload optimization missing in LivingHeroStage.tsx');
const shaderSrc = fs.readFileSync(path.join(root, 'src/components/heroShaders.ts'), 'utf8');
assert.ok(shaderSrc.includes('uNoise') && shaderSrc.includes('uTreeBounds'), 'Shader LUT or early-discard bounds missing in heroShaders.ts');

console.log(
  `OK: ${requiredFiles.length} assets verified, ${esMatches.length} ES/EN bilingual pairs balanced, 4 audited projects & URLs present, homography 3x3 exact, perf guards & privacy checks passed.`
);
