// Módulo de shaders WebGL2, homografía 3×3 y pantalla viva de portátil para LivingHeroStage.
// Cero dependencias externas: todo corre en GPU sobre plates alineados + máscaras RGB compactas.

export type QuadCorners = readonly [
  readonly [number, number],
  readonly [number, number],
  readonly [number, number],
  readonly [number, number],
];

export interface PlateCalibration {
  // Esquinas interiores de la pantalla del portátil en UV del plate: [TL, TR, BR, BL]
  laptopQuad: QuadCorners;
  // Borde superior de la taza de café para el vapor (UV del plate)
  mugRim: readonly [number, number];
  // Centro de la llama del farol de latón (UV del plate)
  lanternPos: readonly [number, number];
  // Elipse de la bahía turquesa [cx, cy, rx, ry] (UV del plate)
  bayEllipse: readonly [number, number, number, number];
  // Posición del sol poniente en Atardecer (UV del plate)
  sunPos: readonly [number, number];
  // Posición del faro costero en Atardecer (UV del plate)
  lighthousePos: readonly [number, number];
  // Caja delimitadora del pueblo costero [xMin, yMin, xMax, yMax] (UV del plate)
  villageBox: readonly [number, number, number, number];
  // Zona de nacimiento de pétalos [xMin, yMin, xMax, yMax] (UV del plate)
  petalSpawn: readonly [number, number, number, number];
  // Anclaje coverUv [ax, ay] y punto de inicio del fundido pictórico inferior
  coverAnchor: readonly [number, number];
  bottomFadeStart: number;
  // Cajas delimitadoras acolchadas [xMin, yMin, xMax, yMax] para descartar temprano en FG_FS
  treeBounds: readonly [number, number, number, number];
  frontBounds: readonly [number, number, number, number];
}

/**
 * Genera una textura repetible R8 de 256×256 con ruido determinístico para muestreo bilineal en GPU.
 * Reemplaza 16 evaluaciones sin() por cada fbm() con 4 lecturas de textura cacheadas en L1.
 */
export function createNoiseLutData(size = 256): Uint8Array {
  const data = new Uint8Array(size * size);
  let seed = 1337;
  for (let i = 0; i < data.length; i++) {
    seed = (seed * 16807) % 2147483647;
    data[i] = Math.floor(((seed - 1) / 2147483646) * 256);
  }
  return data;
}

/**
 * Calcula la homografía inversa 3×3 (column-major para GLSL mat3) que mapea
 * coordenadas UV del plate dentro del cuadrilátero de la pantalla hacia [0,1]².
 */
export function computeQuadToUnitHomography(quad: QuadCorners): Float32Array {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = quad;

  const dx1 = x1 - x2;
  const dy1 = y1 - y2;
  const dx2 = x3 - x2;
  const dy2 = y3 - y2;
  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;

  const det = dx1 * dy2 - dx2 * dy1 || 1e-8;
  const g = (sx * dy2 - dx2 * sy) / det;
  const h = (dx1 * sy - sx * dy1) / det;

  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + h * x3;
  const c = x0;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + h * y3;
  const f = y0;

  // Matriz inversa analítica M⁻¹ (adjunta; escala homogénea es invariante tras dividir por w)
  const i00 = e - f * h;
  const i01 = c * h - b;
  const i02 = b * f - c * e;
  const i10 = f * g - d;
  const i11 = a - c * g;
  const i12 = c * d - a * f;
  const i20 = d * h - e * g;
  const i21 = b * g - a * h;
  const i22 = a * e - b * d;

  // GLSL espera orden column-major
  return new Float32Array([i00, i10, i20, i01, i11, i21, i02, i12, i22]);
}

const NOISE_GLSL = `
uniform sampler2D uNoise;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Ruido de valor cúbico equivalente al procedural usando filtrado bilineal por hardware sobre LUT R8 256×256
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return texture(uNoise, (i + u + 0.5) * (1.0 / 256.0)).r;
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    v += amp * noise(p);
    p = p * 2.03 + 17.1;
    amp *= 0.5;
  }
  return v;
}

vec2 coverUv(vec2 uv, vec2 canvasSize, vec2 texSize, vec2 anchor, float overscan) {
  float canvasAspect = canvasSize.x / max(canvasSize.y, 1.0);
  float texAspect = texSize.x / max(texSize.y, 1.0);
  // Overscan centrado en 0.5 para garantizar margen real en los 4 bordes (cero estiramiento al mover paralaje)
  vec2 c = (uv - 0.5) / overscan + 0.5;
  if (canvasAspect > texAspect) {
    float scale = texAspect / canvasAspect;
    c.y = (c.y - anchor.y) * scale + anchor.y;
  } else {
    float scale = canvasAspect / texAspect;
    c.x = (c.x - anchor.x) * scale + anchor.x;
  }
  return c;
}

float bottomDissolve(vec2 vUv, float startY) {
  // Respeta 100% las pinceladas al óleo originales del plate; solo suaviza el último ~3% del margen plano inferior
  float bristle = (fbm(vec2(vUv.x * 42.0, vUv.y * 12.0)) - 0.5) * 0.012;
  float alpha = 1.0 - smoothstep(startY + bristle, 0.998, vUv.y);
  return smoothstep(0.0, 1.0, alpha);
}
`;

export const FULLSCREEN_VS = `#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Pase 1: Paisaje limpio (cielo, montañas, nubes pintadas, bahía, pueblo, faro y pradera con viento + brisa del cursor)
export const BG_FS = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform sampler2D uBackDay;
uniform sampler2D uBackDusk;
uniform sampler2D uLife;
uniform sampler2D uClouds;
uniform float uMode;
uniform float uTime;
uniform float uStill;
uniform float uMobileBoost;
uniform float uFlick;
uniform vec2 uCam;
uniform vec2 uBreezePos;
uniform vec2 uBreezeVel;
uniform vec2 uCanvasSize;
uniform vec2 uTexSize;
uniform vec2 uAnchor;
uniform float uOverscan;
uniform vec4 uBay;
uniform vec2 uSun;
uniform vec2 uLighthouse;
uniform vec4 uVillage;
uniform vec2 uLantern;
uniform float uAspect;

${NOISE_GLSL}

// Banda desplazable de sprites de nubes pintadas al óleo (hoja 3×3)
vec4 cloudDeck(vec2 b, float y0, float band, float cell, float speed, float seed, float t) {
  float u = (b.x * uAspect - t * speed + seed * 0.37) / cell;
  float id = floor(u);
  float fx = fract(u);
  float r = hash(vec2(id, seed));
  if (r < 0.16) return vec4(0.0);

  float jitterY = (hash(vec2(id, seed + 5.1)) - 0.5) * band * 0.9;
  float wScale = mix(0.82, 1.15, hash(vec2(id, seed + 11.7)));
  float lx = (fx - 0.5) / wScale + 0.5;
  float h = band * mix(1.75, 2.35, hash(vec2(id, seed + 19.3)));
  float ly = (b.y - (y0 + jitterY)) / max(h, 0.01) + 0.5;
  if (lx < 0.02 || lx > 0.98 || ly < 0.02 || ly > 0.98) return vec4(0.0);

  // Respiración suave de los bordes de la nube con FBM
  vec2 q = vec2(b.x * uAspect, b.y);
  vec2 puff = vec2(
    fbm(q * 8.0 + vec2(t * 0.04, seed)) - 0.5,
    fbm(q * 8.0 - vec2(t * 0.03, seed + 3.0)) - 0.5
  ) * 0.032 * (1.0 - uStill);
  vec2 sp = clamp(vec2(lx, ly) + puff, 0.01, 0.99);

  float idx = floor(hash(vec2(id, seed + 29.3)) * 9.0);
  float col = mod(idx, 3.0);
  float row = floor(idx / 3.0);
  vec2 atlasUv = vec2((col + sp.x) / 3.0, (row + sp.y) / 3.0);
  vec4 tex = texture(uClouds, atlasUv);

  float edge = smoothstep(0.02, 0.14, lx) * smoothstep(0.98, 0.86, lx)
             * smoothstep(0.02, 0.18, ly) * smoothstep(0.98, 0.82, ly);
  return vec4(tex.rgb, tex.a * edge);
}

void main() {
  float t = uTime;
  float motion = 1.0 - uStill;
  vec2 b0 = coverUv(vUv, uCanvasSize, uTexSize, uAnchor, uOverscan);

  // Paralaje de cámara estratificado por profundidad (cielo lejano 0.10 -> pasto cercano 0.62)
  float depth = smoothstep(0.36, 0.98, b0.y);
  vec2 camShift = uCam * mix(0.10, 0.62, depth);
  vec2 b = clamp(b0 + camShift, vec2(0.002), vec2(0.998));
  vec2 q = vec2(b.x * uAspect, b.y);

  // Mapa RGB de zonas vivas: R=nubes valle, G=pradera/pasto, B=cielo alto
  vec3 L = texture(uLife, b).rgb;
  vec2 d = vec2(0.0);

  if (motion > 0.01) {
    // 1. Movimiento orgánico del pasto + brisa del cursor: solo en píxeles con máscara de pradera (L.g > 0)
    if (L.g > 0.004) {
      float gust = 0.55 + 0.45 * sin(t * 0.48 - q.x * 3.2) * sin(t * 0.19 + 1.3);
      float tremble = fbm(q * 34.0 + vec2(t * 1.05, t * 0.55)) - 0.5;
      vec2 grassSway = vec2(
        sin(t * 1.35 + q.y * 22.0 + q.x * 8.0) * 0.0022 * gust + tremble * 0.0020,
        tremble * 0.0011 + cos(t * 1.15 + q.x * 18.0) * 0.0007 * gust
      ) * uMobileBoost;

      vec2 toCursor = vec2((b.x - uBreezePos.x) * uAspect, b.y - uBreezePos.y);
      float cursorMask = exp(-dot(toCursor, toCursor) * mix(24.0, 14.0, clamp(uMobileBoost - 1.0, 0.0, 1.0)));
      vec2 cursorBreeze = vec2(
        -uBreezeVel.x * 0.013,
        -uBreezeVel.y * 0.005 - abs(uBreezeVel.x) * 0.0025
      ) * cursorMask * uMobileBoost;

      d += L.g * (0.45 + depth) * (grassSway + cursorBreeze);
    }

    // 2. Deriva lenta del mar de nubes del valle: solo donde L.r > 0
    if (L.r > 0.004) {
      float c1 = fbm(q * 2.8 + vec2(-t * 0.028, t * 0.007)) - 0.5;
      float c2 = fbm(q * 6.5 + vec2(-t * 0.042, 0.0)) - 0.5;
      d += L.r * vec2((c1 * 0.015 + c2 * 0.005) / uAspect, c1 * 0.0045);
    }

    // 3. Brisa en cielo alto: solo donde L.b > 0
    if (L.b > 0.004) {
      float skyDrift = fbm(q * 2.1 + vec2(-t * 0.045, 0.0)) - 0.5;
      d += L.b * vec2(skyDrift * 0.0055 / uAspect, skyDrift * 0.0016);
    }
  }

  vec2 uvSample = clamp(b + d * motion, vec2(0.001), vec2(0.999));
  vec3 dayCol = vec3(0.0);
  vec3 eveCol = vec3(0.0);
  vec3 col;
  // En estado estable (Día o Atardecer) muestreamos una sola textura de fondo en vez de ambas
  if (uMode <= 0.001) {
    dayCol = texture(uBackDay, uvSample).rgb;
    col = dayCol;
  } else if (uMode >= 0.999) {
    eveCol = texture(uBackDusk, uvSample).rgb;
    col = eveCol;
  } else {
    dayCol = texture(uBackDay, uvSample).rgb;
    eveCol = texture(uBackDusk, uvSample).rgb;
    col = mix(dayCol, eveCol, uMode);
  }

  // 4. Dos bandas de nubes pintadas al óleo: evaluadas estrictamente en su franja vertical y máscara
  if (L.r > 0.004 && b.y > 0.32 && b.y < 0.60) {
    vec4 valleyCloud = cloudDeck(b, 0.455, 0.068, 0.36, 0.0055, 1.3, t);
    if (valleyCloud.a > 0.001) {
      vec3 valleyDay = valleyCloud.rgb * vec3(1.03, 1.01, 0.98) + vec3(0.02, 0.015, 0.0);
      vec3 valleyDusk = valleyCloud.rgb * vec3(0.84, 0.60, 0.66) + vec3(0.07, 0.03, 0.05);
      vec3 valleyTint = mix(valleyDay, valleyDusk, uMode);
      col = mix(col, valleyTint, valleyCloud.a * L.r * 0.78);
    }
  }

  // Cielo superior: nubes pintadas avanzando por todo el cielo (más sutiles detrás del título izquierdo)
  if (L.b > 0.004 && b.y < 0.38) {
    vec4 highCloud = cloudDeck(b, 0.195, 0.095, 0.42, 0.0115, 7.9, t);
    if (highCloud.a > 0.001) {
      float textProtect = mix(0.40, 0.82, smoothstep(0.18, 0.56, b.x));
      vec3 highDay = highCloud.rgb * vec3(1.05, 1.04, 1.01) + vec3(0.02, 0.02, 0.02);
      vec3 highDusk = highCloud.rgb * vec3(0.94, 0.60, 0.50) + vec3(0.09, 0.03, 0.03);
      vec3 highTint = mix(highDay, highDusk, uMode);
      col = mix(col, highTint, highCloud.a * L.b * textProtect * mix(0.82, 0.68, uMode));
    }
  }

  // 5. Sombras de nubes rodando suavemente sobre la pradera dorada (solo donde L.g > 0)
  if (motion > 0.01 && L.g > 0.004) {
    float shade = fbm(q * 1.7 + vec2(-t * 0.035, t * 0.010)) - 0.5;
    col *= 1.0 + L.g * shade * mix(0.20, 0.10, uMode);
    col += L.g * max(shade, 0.0) * vec3(0.048, 0.034, 0.0) * (1.0 - uMode);
  }

  // 6. Destellos y leve oleaje restringidos estrictamente al agua turquesa de la bahía (cero sangrado en cerros o nubes)
  vec2 bayDelta = (b - uBay.xy) / max(uBay.zw, vec2(0.001));
  float bayR2 = dot(bayDelta, bayDelta);
  if (bayR2 < 1.0) {
    float inBay = 1.0 - smoothstep(0.55, 1.0, bayR2);
    vec3 refDay = uMode >= 0.999 ? texture(uBackDay, uvSample).rgb : dayCol;
    float lumDay = dot(refDay, vec3(0.299, 0.587, 0.114));
    float tealChroma = min(refDay.g - refDay.r, refDay.b - refDay.r);
    float waterMask = smoothstep(0.038, 0.125, tealChroma)
                    * smoothstep(0.36, 0.50, lumDay)
                    * (1.0 - smoothstep(0.77, 0.88, lumDay));
    float bayWeight = inBay * waterMask;
    if (bayWeight > 0.005) {
      // Ondulación horizontal mínima sobre el agua turquesa
      float wave = sin(b.y * 340.0 + t * 2.2 + b.x * 40.0) * 0.0006 * motion * bayWeight;
      vec2 ripUv = clamp(uvSample + vec2(wave, 0.0), vec2(0.001), vec2(0.999));
      vec3 ripCol;
      if (uMode <= 0.001) {
        ripCol = texture(uBackDay, ripUv).rgb;
      } else if (uMode >= 0.999) {
        ripCol = texture(uBackDusk, ripUv).rgb;
      } else {
        ripCol = mix(texture(uBackDay, ripUv).rgb, texture(uBackDusk, ripUv).rgb, uMode);
      }
      col = mix(col, ripCol, bayWeight * 0.85);

      float g1 = noise(vec2(b.x * 240.0 + t * 0.95, b.y * 860.0 - t * 0.55));
      float g2 = noise(vec2(b.x * 130.0 - t * 0.72, b.y * 410.0 + t * 0.35));
      float glint = smoothstep(0.52, 0.82, g1 * g2 * 1.48) * mix(0.35, 1.0, motion);
      vec3 glintTint = mix(vec3(0.55, 0.55, 0.46), vec3(0.45, 0.32, 0.25), uMode);
      col += glintTint * glint * bayWeight * 0.58;
    }
  }

  // 7. Efectos luminosos de Atardecer (suavizados continuamente con uMode)
  if (uMode > 0.005) {
    // 7a. Halo respirante del sol poniente
    vec2 sunD = vec2((b.x - uSun.x) * uAspect, b.y - uSun.y);
    float sunR2 = dot(sunD, sunD);
    if (sunR2 < 0.45) {
      float sunBreath = 0.75 + 0.25 * sin(t * 0.55) * motion;
      float sunHalo = (exp(-sunR2 / 0.0045) * 0.14 + exp(-sunR2 / 0.06) * 0.038) * sunBreath;
      col += vec3(1.0, 0.62, 0.28) * sunHalo * uMode;
    }

    // 7b. Ventanas del pueblo parpadeando individualmente en cuadrícula fina
    float inVillage = step(uVillage.x, b.x) * step(b.x, uVillage.z)
                    * step(uVillage.y, b.y) * step(b.y, uVillage.w);
    if (inVillage > 0.5) {
      float warmPx = smoothstep(0.58, 0.92, eveCol.r) * smoothstep(0.08, 0.28, eveCol.r - eveCol.b);
      vec2 cell = floor(b * vec2(420.0, 236.0));
      float phase = hash(cell + 3.0) * 40.0;
      float speed = 0.28 + hash(cell) * 0.85;
      float tw = 0.62 + 0.38 * sin(t * speed + phase) * motion;
      col += vec3(0.32, 0.20, 0.07) * warmPx * tw * uMode;
    }

    // 7c. Faro costero: haz rotatorio + destello especular de lente
    vec2 lp = vec2((b.x - uLighthouse.x) * uAspect, b.y - uLighthouse.y);
    float distX = abs(lp.x);
    if (distX < 0.85 && abs(lp.y) < 0.24) {
      float th = t * 0.68 * motion + 0.4;
      float sweepDir = sin(th);
      float side = step(0.0, lp.x * sweepDir);
      float coneWidth = 0.002 + 0.055 * distX;
      float beam = side * exp(-pow(lp.y / coneWidth, 2.0)) * exp(-distX * 6.5) * abs(sweepDir);
      float lpR2 = dot(lp, lp);
      float flash = pow(max(cos(th), 0.0), 10.0) * exp(-lpR2 / 0.00018);
      float core = exp(-lpR2 / 0.00008) * 0.35;
      col += vec3(1.0, 0.92, 0.72) * (beam * 0.26 + flash * 0.72 + core) * uMode;
    }

    // 7d. Baño cálido parpadeante del farol proyectado sobre la pradera cercana (uFlick precomputado en CPU)
    vec2 lan = (b - uLantern) / vec2(0.19, 0.12);
    float lanR2 = dot(lan, lan);
    if (lanR2 < 4.5) {
      col *= 1.0 + uMode * exp(-lanR2 * 1.6) * ((uFlick * 0.20 - 0.04) * motion + 0.06);
    }
  }

  outColor = vec4(col, 1.0);
}
`;

// Pase 2: Rama de cerezo viva + primer plano sólido (pantalón negro, botines, portátil con pantalla 3×3, café con vapor y farol)
export const FG_FS = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform sampler2D uFrontDay;
uniform sampler2D uFrontDusk;
uniform sampler2D uMattes;
uniform sampler2D uScreen;
uniform mat3 uLapH;
uniform float uMode;
uniform float uTime;
uniform float uStill;
uniform float uMobileBoost;
uniform float uFlick;
uniform vec2 uCam;
uniform vec2 uTreeShift;
uniform vec2 uPicnicShift;
uniform vec2 uBreezePos;
uniform vec2 uBreezeVel;
uniform vec2 uCanvasSize;
uniform vec2 uTexSize;
uniform vec2 uAnchor;
uniform float uOverscan;
uniform vec2 uMugRim;
uniform vec2 uLantern;
uniform vec4 uTreeBounds;
uniform vec4 uFrontBounds;
uniform float uAspect;

${NOISE_GLSL}

void main() {
  vec2 b0 = coverUv(vUv, uCanvasSize, uTexSize, uAnchor, uOverscan);

  // Descarte temprano fuera de la rama de cerezo y del primer plano (~65-75% del lienzo vacío)
  bool inTree = b0.x >= uTreeBounds.x && b0.x <= uTreeBounds.z
             && b0.y >= uTreeBounds.y && b0.y <= uTreeBounds.w;
  bool inFront = b0.x >= uFrontBounds.x && b0.x <= uFrontBounds.z
              && b0.y >= uFrontBounds.y && b0.y <= uFrontBounds.w;
  if (!inTree && !inFront) discard;

  float t = uTime;
  float motion = 1.0 - uStill;

  vec3 treeCol = vec3(0.0);
  float treeAlpha = 0.0;

  // --- A. Rama de cerezo en esquina superior derecha (paralaje 0.85 + anclaje suave en el borde derecho) ---
  if (inTree) {
    float treePin = 1.0 - smoothstep(0.92, 1.0, b0.x);
    vec2 treeDelta = uTreeShift * mix(0.22, 1.0, treePin);
    vec2 bt = clamp(b0 + uCam * 0.85 + treeDelta, vec2(0.002), vec2(0.998));
    vec2 qt = vec2(bt.x * uAspect, bt.y);
    vec2 uvTree = bt;

    if (motion > 0.01) {
      float gust = 0.55 + 0.45 * sin(t * 0.42 - qt.x * 3.2) * sin(t * 0.17 + 1.3);
      float reach = clamp((1.02 - bt.x) * 1.65, 0.10, 1.0);
      float tremble = fbm(qt * 26.0 + vec2(t * 0.8, t * 0.45)) - 0.5;

      vec2 toCurTree = vec2((bt.x - uBreezePos.x) * uAspect, bt.y - uBreezePos.y);
      float treeCur = exp(-dot(toCurTree, toCurTree) * 16.0);

      vec2 dt = reach * uMobileBoost * vec2(
        sin(t * 0.95 + qt.x * 5.0) * 0.0028 * gust + tremble * 0.0020 - uBreezeVel.x * 0.010 * treeCur,
        cos(t * 0.75 + qt.x * 4.0) * 0.0024 * gust + tremble * 0.0014 - uBreezeVel.y * 0.0045 * treeCur
      );
      uvTree = clamp(bt + vec2(dt.x / uAspect, dt.y), vec2(0.001), vec2(0.999));
    }

    treeAlpha = texture(uMattes, uvTree).g;
    if (treeAlpha > 0.002) {
      if (uMode <= 0.001) {
        treeCol = texture(uFrontDay, uvTree).rgb;
      } else if (uMode >= 0.999) {
        treeCol = texture(uFrontDusk, uvTree).rgb;
      } else {
        treeCol = mix(texture(uFrontDay, uvTree).rgb, texture(uFrontDusk, uvTree).rgb, uMode);
      }
      if (motion > 0.01) {
        // Luz solar filtrándose suavemente por las flores
        treeCol *= 1.0 + (fbm(qt * 6.0 + vec2(t * 0.11, -t * 0.07)) - 0.5) * 0.12;
      }
    }
  }

  vec3 frontCol = vec3(0.0);
  float frontAlpha = 0.0;
  vec3 steamCol = vec3(0.0);
  float steamAlpha = 0.0;

  // --- B-E. Primer plano sólido + pantalla 3×3 + farol + vapor del café ---
  if (inFront) {
    float bottomPin = 1.0 - smoothstep(0.875, 0.955, b0.y);
    vec2 picnicDelta = vec2(uPicnicShift.x * mix(0.35, 1.0, bottomPin), uPicnicShift.y * bottomPin);
    vec2 bf = clamp(b0 + uCam * 1.0 + picnicDelta, vec2(0.002), vec2(0.998));
    vec3 matF = texture(uMattes, bf).rgb;
    frontAlpha = matF.r;

    if (frontAlpha > 0.001) {
      vec3 frontDay = vec3(0.0);
      if (uMode <= 0.001) {
        frontDay = texture(uFrontDay, bf).rgb;
        frontCol = frontDay;
      } else if (uMode >= 0.999) {
        frontCol = texture(uFrontDusk, bf).rgb;
      } else {
        frontDay = texture(uFrontDay, bf).rgb;
        frontCol = mix(frontDay, texture(uFrontDusk, bf).rgb, uMode);
      }

      // --- C. Proyección 3×3 en perspectiva de la pantalla viva del portátil + resplandor sobre el teclado ---
      if (frontAlpha > 0.2) {
        vec3 lp = uLapH * vec3(bf, 1.0);
        vec2 su = lp.xy / max(lp.z, 1e-5);
        float edgeDist = min(min(su.x, 1.0 - su.x), min(su.y, 1.0 - su.y));

        if (edgeDist > -0.04) {
          float inside = smoothstep(-0.004, 0.012, edgeDist);
          if (inside > 0.001) {
            vec2 clampedSu = clamp(su, 0.0, 1.0);
            vec3 scr = texture(uScreen, clampedSu).rgb;
            vec3 bloom = textureLod(uScreen, clampedSu, 3.2).rgb;

            // Transferir micro-textura de pincelada del plate sobre la pantalla para integración pictórica real
            vec3 hpRef = uMode >= 0.999 ? texture(uFrontDay, bf).rgb : frontDay;
            vec2 px = 2.5 / uTexSize;
            vec3 blurPlate = (
              texture(uFrontDay, bf + vec2(px.x, 0.0)).rgb +
              texture(uFrontDay, bf - vec2(px.x, 0.0)).rgb +
              texture(uFrontDay, bf + vec2(0.0, px.y)).rgb +
              texture(uFrontDay, bf - vec2(0.0, px.y)).rgb
            ) * 0.25;
            vec3 highPass = (hpRef - blurPlate) * 0.35;

            vec2 centerD = clampedSu - 0.5;
            float vig = 1.0 - dot(centerD, centerD) * 0.38;
            float sheen = smoothstep(0.15, 0.95, 1.0 - abs(clampedSu.x * 0.85 + clampedSu.y * 0.45 - 0.42)) * mix(0.055, 0.028, uMode);

            vec3 litScreen = (pow(max(scr, vec3(0.0)), vec3(1.12)) * mix(0.88, 1.05, uMode) + bloom * mix(0.10, 0.36, uMode)) * vig;
            litScreen += vec3(0.75, 0.82, 0.95) * sheen + highPass;
            frontCol = mix(frontCol, clamp(litScreen, 0.0, 1.0), inside);
          }

          float bezelGlow = smoothstep(-0.04, 0.0, edgeDist) * (1.0 - smoothstep(0.0, 0.015, edgeDist));
          frontCol += vec3(0.16, 0.24, 0.34) * bezelGlow * mix(0.06, 0.22, uMode);
        }

        // Resplandor de la pantalla proyectado sobre el teclado y la manta en Atardecer
        if (su.x > -0.18 && su.x < 1.18 && su.y > 1.0 && su.y < 2.35) {
          float kx = smoothstep(-0.18, 0.15, su.x) * smoothstep(1.18, 0.85, su.x);
          float ky = exp(-(su.y - 1.0) * 2.15);
          vec3 avgScr = textureLod(uScreen, vec2(clamp(su.x, 0.08, 0.92), 0.78), 4.5).rgb;
          frontCol += (avgScr + vec3(0.10, 0.15, 0.22)) * kx * ky * mix(0.05, 0.52, uMode);
        }
      }

      // --- D. Parpadeo cálido del farol sobre el primer plano en Atardecer ---
      if (uMode > 0.005 && frontAlpha > 0.05) {
        vec2 lan = (bf - uLantern) / vec2(0.14, 0.12);
        float lanR2 = dot(lan, lan);
        if (lanR2 < 4.5) {
          float pool = exp(-lanR2 * 1.9);
          frontCol *= 1.0 + uMode * pool * ((uFlick * 0.22 - 0.04) * motion + 0.05);
        }
        if (matF.b > 0.005) {
          frontCol += vec3(0.32, 0.20, 0.05) * matF.b * uMode * (0.78 + 0.22 * uFlick * motion);
        }
      }
    }

    // --- E. Vapor suave saliendo de la taza de café en coordenadas bloqueadas del plate (jamás se desalinea) ---
    if (motion > 0.01) {
      vec2 rel = vec2((bf.x - uMugRim.x) * uAspect, uMugRim.y - bf.y);
      if (rel.y > -0.005 && rel.y < 0.115 && abs(rel.x) < 0.055) {
        float h = clamp(rel.y / 0.105, 0.0, 1.0);
        float curl = sin(h * 7.5 - t * 1.65) * 0.0065 * h + cos(h * 4.2 - t * 1.1) * 0.004 * h
                   - uBreezeVel.x * 0.014 * h;
        float width = 0.0065 + h * 0.017;
        float envX = exp(-pow((rel.x - curl) / width, 2.0));
        float envY = smoothstep(0.0, 0.16, h) * (1.0 - smoothstep(0.55, 1.0, h));
        float wisp = fbm(vec2((rel.x - curl) * 38.0, rel.y * 28.0 - t * 0.95));
        steamAlpha = envX * envY * smoothstep(0.34, 0.78, wisp) * mix(0.24, 0.34, uMode);
        steamCol = mix(vec3(0.99, 0.97, 0.93), vec3(0.98, 0.86, 0.68), uMode);
      }
    }
  }

  // Composición limpia en orden: árbol -> primer plano sólido -> vapor de café
  vec3 compCol = treeCol;
  float compAlpha = treeAlpha;

  if (frontAlpha > 0.001) {
    compCol = mix(compCol, frontCol, frontAlpha);
    compAlpha = max(compAlpha, frontAlpha);
  }
  if (steamAlpha > 0.001) {
    compCol = mix(compCol, steamCol, steamAlpha / max(compAlpha + steamAlpha * (1.0 - compAlpha), 0.001));
    compAlpha = compAlpha + steamAlpha * (1.0 - compAlpha);
  }

  if (compAlpha <= 0.001) discard;
  outColor = vec4(compCol * compAlpha, compAlpha);
}
`;

// Pase 4 (gl.blendFunc(ZERO, SRC_ALPHA)): multiplica el lienzo ya compuesto por la disolución pictórica inferior
// Garantiza premultiplied alpha exacto (0 sangrado del fondo sobre la manta y 0 línea divisora).
export const DISSOLVE_FS = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform float uBottomStart;

${NOISE_GLSL}

void main() {
  float a = bottomDissolve(vUv, uBottomStart);
  outColor = vec4(1.0, 1.0, 1.0, a);
}
`;

// Pase 3: Pétalos de cerezo GPU (gl.POINTS) con volteo 3D, bokeh de profundidad y brisa del cursor
export const PETAL_VS = `#version 300 es
layout(location = 0) in vec4 aPetal; // [rx, ry, depth z, phase ph]

uniform float uTime;
uniform float uAspect;
uniform vec2 uCam;
uniform vec2 uBreezePos;
uniform vec2 uBreezeVel;
uniform vec2 uCanvasSize;
uniform vec2 uTexSize;
uniform vec2 uAnchor;
uniform float uOverscan;
uniform vec4 uSpawn; // [xMin, yMin, xMax, yMax] en UV del plate
uniform float uPxScale;

out float vAng;
out float vPh;
out float vZ;
out float vAlpha;

float hash1(float n) {
  return fract(sin(n * 127.1 + 311.7) * 43758.5453123);
}

// Inversa de coverUv para llevar UV del plate -> NDC de pantalla [-1, 1]
vec2 plateToScreen(vec2 p) {
  float canvasAspect = uCanvasSize.x / max(uCanvasSize.y, 1.0);
  float texAspect = uTexSize.x / max(uTexSize.y, 1.0);
  vec2 s = p;
  if (canvasAspect > texAspect) {
    float scale = texAspect / canvasAspect;
    s.y = (s.y - uAnchor.y) / scale + uAnchor.y;
  } else {
    float scale = canvasAspect / texAspect;
    s.x = (s.x - uAnchor.x) / scale + uAnchor.x;
  }
  return (s - 0.5) * uOverscan + 0.5;
}

void main() {
  float z = aPetal.z;
  float ph = aPetal.w;

  float period = mix(30.0, 18.0, z) * (0.85 + 0.3 * ph);
  float turn = uTime / period + ph * 3.7;
  float cycle = floor(turn);
  float life = fract(turn);
  float s = life * period;

  // Origen fresco dentro de la copa del cerezo en cada ciclo
  float sx = mix(uSpawn.x, uSpawn.z, hash1(cycle * 13.7 + aPetal.x * 91.3));
  float sy = mix(uSpawn.y, uSpawn.w, hash1(cycle * 29.1 + aPetal.y * 67.9));

  float vx = (-0.015 - 0.014 * z) / uAspect;
  float vy = 0.024 + 0.022 * z;
  float rockX = sin(s * 0.6 + ph * 20.0) * 0.018 * (0.5 + z) / uAspect;
  float gustX = -0.012 * sin(uTime * 0.14 + sy * 4.0) * s * 0.14 / uAspect;
  float flutterY = sin(s * 0.95 + ph * 11.0) * 0.0055;

  vec2 p = vec2(sx + vx * s + rockX + gustX, sy + vy * s + flutterY);

  // Empuje direccional suave cuando el cursor barre cerca del pétalo
  vec2 toCur = vec2((p.x - uBreezePos.x) * uAspect, p.y - uBreezePos.y);
  float curInf = exp(-dot(toCur, toCur) * 14.0);
  p += vec2(uBreezeVel.x * 0.045 / uAspect, uBreezeVel.y * 0.032) * curInf * (0.55 + z * 0.65);

  // Paralaje inverso por profundidad
  p -= uCam * (0.28 + z * 1.05);

  vec2 scr = plateToScreen(p);
  gl_Position = vec4(scr.x * 2.0 - 1.0, 1.0 - scr.y * 2.0, 0.0, 1.0);
  gl_PointSize = max(3.0, (7.5 + z * z * 16.5) * uPxScale);

  // Desvanecimiento suave al aparecer, al caer y antes del borde inferior
  float fadeLife = smoothstep(0.0, 0.06, life) * (1.0 - smoothstep(0.80, 1.0, life));
  float fadeBottom = 1.0 - smoothstep(0.84, 0.94, scr.y);
  float nearBokeh = mix(0.92, 0.66, smoothstep(0.74, 1.0, z));

  vAng = s * (0.35 + ph * 0.72) + ph * 6.283;
  vPh = ph;
  vZ = z;
  vAlpha = fadeLife * fadeBottom * nearBokeh;
}
`;

export const PETAL_FS = `#version 300 es
precision highp float;

in float vAng;
in float vPh;
in float vZ;
in float vAlpha;

uniform float uMode;
out vec4 outColor;

void main() {
  if (vAlpha <= 0.01) discard;

  vec2 c = gl_PointCoord - 0.5;
  float ca = cos(vAng);
  float sa = sin(vAng);
  vec2 r = vec2(c.x * ca - c.y * sa, c.x * sa + c.y * ca);

  // Acortamiento en Y para simular volteo 3D real del pétalo cayendo
  float flip = 3.4 + 2.2 * sin(vAng * 1.7 + vPh * 9.0);
  vec2 e = vec2(r.x * 2.15, r.y * flip);
  // Ligera curvatura almendrada de pétalo de cerezo
  e.x += e.y * e.y * 0.24;

  float dist = length(e);
  float soft = mix(0.70, 0.28, smoothstep(0.68, 1.0, vZ));
  float shape = 1.0 - smoothstep(soft, 1.0, dist);
  if (shape <= 0.01) discard;

  vec3 dayCol = vPh < 0.33
    ? vec3(0.985, 0.87, 0.895)
    : (vPh < 0.66 ? vec3(1.0, 0.945, 0.95) : vec3(0.955, 0.78, 0.825));
  dayCol *= 0.9 + 0.2 * e.x;
  vec3 duskCol = dayCol * vec3(0.92, 0.68, 0.64) + vec3(0.03, 0.0, 0.02);
  vec3 col = mix(dayCol, duskCol, uMode);

  float a = shape * vAlpha;
  outColor = vec4(col * a, a);
}
`;

// Líneas sobrias y reales del stack de Eduardo para la pantalla viva del portátil (cero pixel-art)
const CODE_LINES = [
  { text: 'eduardo@mirador ~/systems/esports-platform', color: '#8ab4d8' },
  { text: '$ docker compose up -d api oracle-db web', color: '#e6c17a' },
  { text: '[ok] oracle-xe     healthy  (PL/SQL packages: 14)', color: '#86c89d' },
  { text: '[ok] nestjs-api    :4000    (audit triggers ready)', color: '#86c89d' },
  { text: '[ok] nextjs-web    :3000    (SSR + TypeScript)', color: '#86c89d' },
  { text: '', color: '#6b7785' },
  { text: '// dw_esports :: etl pipeline', color: '#7b8b9e' },
  { text: 'const sources = ["oracle", "sqlserver", "mongo", "xlsx"];', color: '#d7dfe8' },
  { text: 'export async function syncDatamarts(batchId: string) {', color: '#e2b872' },
  { text: '  const cube = await olap.refresh("DW_ESPORTS", batchId);', color: '#c8d6e5' },
  { text: '  return { datamarts: 4, status: cube.state };', color: '#9ec5e6' },
  { text: '}', color: '#e2b872' },
  { text: '', color: '#6b7785' },
  { text: '$ npm run check && npm run build', color: '#e6c17a' },
  { text: 'PASS  4 systems · ES/EN parity · 0 errors', color: '#86c89d' },
  { text: 'deploy -> eduardovlz.pages.dev [live]', color: '#9ec5e6' },
];

/**
 * Dibuja el estado actual de la terminal/editor oscuro en el canvas offscreen (512×320).
 * Se actualiza solo ~6 fps cuando hay movimiento para gastar prácticamente 0% de CPU.
 */
export function drawLaptopScreen(
  ctx: CanvasRenderingContext2D,
  timeSec: number,
  duskMix: number,
  reducedMotion: boolean,
  drawChrome = true
): void {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  const bgColor = duskMix > 0.5 ? '#0e131b' : '#121822';

  if (drawChrome) {
    // Fondo carbón oscuro ligeramente más cálido/profundo al atardecer
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, w, h);

    // Barra superior minimalista del editor
    ctx.fillStyle = '#1b2432';
    ctx.fillRect(0, 0, w, 26);

    const dots = ['#c96f63', '#d9a75c', '#6ea87d'];
    for (let i = 0; i < dots.length; i++) {
      ctx.fillStyle = dots[i];
      ctx.beginPath();
      ctx.arc(16 + i * 14, 13, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#8b9bb0';
    ctx.font = '600 11px ui-monospace, SFMono-Regular, Consolas, monospace';
    ctx.fillText('portfolio — systems.ts', 68, 17);

    // Panel lateral discreto de archivos
    ctx.fillStyle = '#141c27';
    ctx.fillRect(0, 26, 86, h - 46);
    ctx.fillStyle = 'rgba(232, 168, 85, 0.22)';
    ctx.fillRect(0, 58, 86, 18);

    const files = ['esports.sql', 'systems.ts', 'etl-dw.ts', 'deploy.yml'];
    ctx.font = '500 10.5px ui-monospace, SFMono-Regular, Consolas, monospace';
    for (let idx = 0; idx < files.length; idx++) {
      ctx.fillStyle = idx === 1 ? '#f0c57b' : '#738499';
      ctx.fillText(files[idx], 10, 48 + idx * 22);
    }

    // Divisor vertical
    ctx.fillStyle = '#233042';
    ctx.fillRect(86, 26, 1, h - 46);

    // Barra de estado inferior
    ctx.fillStyle = '#1a2535';
    ctx.fillRect(0, h - 20, w, 20);
    ctx.fillStyle = '#e8a855';
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Consolas, monospace';
    ctx.fillText('MAIN', 10, h - 6);
    ctx.fillStyle = '#92a5bc';
    ctx.fillText('TypeScript · PL/SQL · Docker · Cloudflare', 56, h - 6);
  } else {
    // Repintar solo el área de código móvil (evita redibujar barra superior, sidebar y estado cada tick)
    ctx.fillStyle = bgColor;
    ctx.fillRect(87, 26, w - 87, h - 46);
  }

  // Líneas de código/terminal con scroll lento o fijo en reduced-motion
  const lineH = 17.5;
  const scrollOffset = reducedMotion ? 0 : (timeSec * 0.45) % CODE_LINES.length;
  const firstIdx = Math.floor(scrollOffset);
  const frac = scrollOffset - firstIdx;

  ctx.save();
  ctx.beginPath();
  ctx.rect(92, 30, w - 98, h - 52);
  ctx.clip();

  ctx.font = '500 12px ui-monospace, SFMono-Regular, Consolas, monospace';
  for (let row = 0; row < 16; row++) {
    const lineIdx = (firstIdx + row) % CODE_LINES.length;
    const entry = CODE_LINES[lineIdx];
    const y = 46 + (row - frac) * lineH;
    // Número de línea sutil
    ctx.fillStyle = '#47566a';
    ctx.fillText(lineIdx < 9 ? `0${lineIdx + 1}` : `${lineIdx + 1}`, 98, y);
    ctx.fillStyle = entry.color;
    ctx.fillText(entry.text, 122, y);
  }
  ctx.restore();

  // Cursor parpadeante al final de la línea activa
  const blink = reducedMotion ? 1 : Math.sin(timeSec * 4.2) > -0.15 ? 1 : 0;
  if (blink) {
    ctx.fillStyle = '#e8a855';
    ctx.fillRect(122, h - 38, 7, 13);
  }
}
