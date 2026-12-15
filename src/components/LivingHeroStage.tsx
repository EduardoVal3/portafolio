import { useEffect, useRef, useState } from 'react';
import type { Theme } from '../data/portfolio';

import mobileDayPlate from '../../assets/plates/hero-landscape-plate.png';
import mobileDuskPlate from '../../assets/plates/hero-landscape-dusk.png';
import desktopDayPlate from '../../assets/plates/hero-landscape-desktop-day.png';
import desktopDuskPlate from '../../assets/plates/hero-landscape-desktop-dusk.png';

interface LivingHeroStageProps {
  theme: Theme;
  reducedMotion: boolean;
  altText: string;
}

interface Petal {
  x: number;
  y: number;
  rx: number;
  ry: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  phase: number;
  alpha: number;
  isLeaf: boolean;
}

interface SteamWisp {
  age: number;
  life: number;
  drift: number;
  size: number;
  phase: number;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  radius: number;
}

const VERTEX_SHADER = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Shader WebGL2 para dar vida orgánica por zonas al óleo (pasto, rama de cerezo, nubes, agua y disolución alpha inferior)
const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform sampler2D uDayTex;
uniform sampler2D uDuskTex;
uniform float uTheme;
uniform float uTime;
uniform float uDesktop;
uniform float uMotion;
uniform vec2 uMouse;
uniform vec2 uMouseVel;
uniform float uScroll;
uniform vec2 uTexSize;
uniform vec2 uCanvasSize;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Ajuste tipo object-fit: cover con anclaje inferior-derecho en desktop para nunca cortar el farol
vec2 coverUv(vec2 uv) {
  float canvasAspect = uCanvasSize.x / max(uCanvasSize.y, 1.0);
  float texAspect = uTexSize.x / max(uTexSize.y, 1.0);
  vec2 outUv = uv;
  if (canvasAspect > texAspect) {
    float scale = texAspect / canvasAspect;
    float anchorY = mix(0.5, 1.0, uDesktop);
    outUv.y = (uv.y - anchorY) * scale + anchorY;
  } else {
    float scale = canvasAspect / texAspect;
    float anchorX = mix(0.5, 1.0, uDesktop);
    outUv.x = (uv.x - anchorX) * scale + anchorX;
  }
  return outUv;
}

void main() {
  vec2 uv = coverUv(vUv);

  // Paralaje 2.5D sutil ponderado por profundidad (cielo quieto, primer plano más cercano)
  float depth = smoothstep(0.18, 0.92, uv.y);
  vec2 pOffset = (uMouse - 0.5) * vec2(-0.008, -0.004) * (0.35 + depth * 0.65) * uMotion;
  pOffset.y += uScroll * 0.018 * (0.4 + depth * 0.6) * uMotion;

  vec2 dUv = vec2(0.0);

  if (uMotion > 0.01) {
    // 1. Máscara de exclusión para mantener sólidos los tenis, laptop, taza y farol
    float solidX = mix(smoothstep(0.35, 0.45, uv.x), smoothstep(0.68, 0.76, uv.x), uDesktop);
    float solidY = mix(smoothstep(0.62, 0.70, uv.y), smoothstep(0.65, 0.74, uv.y), uDesktop);
    float solidKeepout = solidX * solidY;

    // 2. Pradera / pasto en movimiento orgánico continuo + empuje reactivo al cursor
    float grassMask = smoothstep(0.54, 0.68, uv.y) * smoothstep(0.98, 0.88, uv.y) * (1.0 - solidKeepout);
    float windWave =
      sin(uv.x * 26.0 - uTime * 2.1 + uv.y * 8.0) * 0.55 +
      sin(uv.x * 48.0 - uTime * 3.1 - uv.y * 12.0) * 0.30 +
      (noise(vec2(uv.x * 16.0 - uTime * 0.65, uv.y * 12.0)) - 0.5) * 0.9;
    dUv.x += windWave * 0.0032 * grassMask;
    dUv.y += sin(uv.x * 32.0 - uTime * 2.4) * 0.0012 * grassMask;

    // 3. Rama de cerezo en la esquina superior derecha meciéndose suavemente con la brisa
    float branchX = mix(smoothstep(0.32, 0.52, uv.x), smoothstep(0.42, 0.58, uv.x), uDesktop);
    float branchY = mix(smoothstep(0.28, 0.04, uv.y), smoothstep(0.34, 0.04, uv.y), uDesktop);
    float branchMask = branchX * branchY;
    float tipFlex = clamp(1.0 - uv.x * 0.7, 0.25, 1.0);
    float branchSway = sin(uTime * 1.15 + uv.x * 5.0) * 0.6 + sin(uTime * 2.05 + uv.y * 9.0) * 0.4;
    dUv.x += branchSway * 0.0024 * branchMask * tipFlex;
    dUv.y += cos(uTime * 1.3 + uv.x * 6.0) * 0.0022 * branchMask * tipFlex;

    // 4. Deriva suave del mar de nubes y ondulación mínima en la bahía turquesa
    float cloudMask = smoothstep(0.30, 0.42, uv.y) * smoothstep(0.66, 0.50, uv.y) * (1.0 - branchMask);
    float cloudDrift = (noise(vec2(uv.x * 7.0 - uTime * 0.14, uv.y * 9.0)) - 0.5) * 0.0042;
    dUv.x += cloudDrift * cloudMask;

    // 5. Desplazamiento vivo interactivo al pasar el cursor por cualquier zona orgánica (pasto, cerezo, nubes)
    vec2 toMouse = vUv - uMouse;
    float aspect = uCanvasSize.x / max(uCanvasSize.y, 1.0);
    vec2 scaledDelta = vec2(toMouse.x * aspect, toMouse.y);
    float dist = length(scaledDelta);
    float brushInfluence = exp(-dist * dist * 16.0);
    float interactiveZone = clamp(grassMask * 1.15 + branchMask * 0.95 + cloudMask * 0.55, 0.0, 1.0);
    vec2 pushDir = dist > 0.0005 ? normalize(toMouse) : vec2(0.0);
    float ripple = sin(dist * 28.0 - uTime * 5.0) * 0.0014;
    dUv += (uMouseVel * 0.16 + pushDir * (0.0065 + ripple)) * brushInfluence * interactiveZone;
  }

  vec2 sampleUv = clamp(uv * 0.985 + 0.0075 + pOffset + dUv, vec2(0.001), vec2(0.999));
  vec3 dayCol = texture(uDayTex, sampleUv).rgb;
  vec3 duskCol = texture(uDuskTex, sampleUv).rgb;
  vec3 color = mix(dayCol, duskCol, uTheme);

  // Reflejo solar/crepuscular suave en la bahía turquesa
  if (uMotion > 0.01) {
    float bayX = mix(smoothstep(0.22, 0.42, uv.x) * smoothstep(0.84, 0.68, uv.x), smoothstep(0.56, 0.72, uv.x) * smoothstep(0.92, 0.80, uv.x), uDesktop);
    float bayY = smoothstep(0.46, 0.54, uv.y) * smoothstep(0.62, 0.54, uv.y);
    float glint = pow(max(0.0, sin(uv.x * 110.0 + uTime * 2.2) * cos(uv.y * 95.0 - uTime * 1.6)), 6.0);
    vec3 glintCol = mix(vec3(1.0, 0.98, 0.92), vec3(1.0, 0.82, 0.55), uTheme);
    color += glintCol * glint * bayX * bayY * 0.14;
  }

  // Disolución orgánica en alpha real hacia 0.0 bastante antes del borde inferior (cero línea divisora posible en Día y Atardecer)
  float brushNoise = (noise(vec2(vUv.x * 20.0, vUv.y * 8.0)) - 0.5) * 0.055;
  float edgeStart = mix(0.77, 0.73, uDesktop);
  float bottomAlpha = 1.0 - smoothstep(edgeStart + brushNoise, 0.945, vUv.y);
  bottomAlpha = smoothstep(0.0, 1.0, bottomAlpha);

  outColor = vec4(color * bottomAlpha, bottomAlpha);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createTexture(gl: WebGL2RenderingContext): WebGLTexture | null {
  const tex = gl.createTexture();
  if (!tex) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    1,
    1,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    new Uint8Array([22, 27, 36, 255])
  );
  return tex;
}

// simplificacion: shader WebGL2 ligero + capa Canvas 2D de partículas en un solo módulo (<380 líneas, cero dependencias);
// cubre desplazamiento orgánico del pasto/cerezo/nubes con cursor, vapor de café, luces crepusculares y disolución alpha sin cortes.
export function LivingHeroStage({ theme, reducedMotion, altText }: LivingHeroStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  const themeTargetRef = useRef(theme === 'dusk' ? 1 : 0);
  const reducedRef = useRef(reducedMotion);
  const pointerRef = useRef({
    targetX: 0.5,
    targetY: 0.5,
    x: 0.5,
    y: 0.5,
    vx: 0,
    vy: 0,
    scroll: 0,
  });

  themeTargetRef.current = theme === 'dusk' ? 1 : 0;
  reducedRef.current = reducedMotion;

  useEffect(() => {
    const container = containerRef.current;
    const glCanvas = glCanvasRef.current;
    const fxCanvas = fxCanvasRef.current;
    if (!container || !glCanvas || !fxCanvas) return;

    const gl = glCanvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: 'default',
    });
    const fxCtx = fxCanvas.getContext('2d');

    if (!gl || !fxCtx) {
      setFallbackMode(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallbackMode(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallbackMode(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallbackMode(true);
      return;
    }

    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uDayTex = gl.getUniformLocation(program, 'uDayTex');
    const uDuskTex = gl.getUniformLocation(program, 'uDuskTex');
    const uTheme = gl.getUniformLocation(program, 'uTheme');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uDesktop = gl.getUniformLocation(program, 'uDesktop');
    const uMotion = gl.getUniformLocation(program, 'uMotion');
    const uMouse = gl.getUniformLocation(program, 'uMouse');
    const uMouseVel = gl.getUniformLocation(program, 'uMouseVel');
    const uScroll = gl.getUniformLocation(program, 'uScroll');
    const uTexSize = gl.getUniformLocation(program, 'uTexSize');
    const uCanvasSize = gl.getUniformLocation(program, 'uCanvasSize');

    const dayTex = createTexture(gl);
    const duskTex = createTexture(gl);
    if (!dayTex || !duskTex) {
      setFallbackMode(true);
      return;
    }

    let currentIsDesktop: boolean | null = null;
    let texWidth = 2752;
    let texHeight = 1536;
    let width = 1;
    let height = 1;
    let smoothTheme = themeTargetRef.current;
    let disposed = false;

    const uploadImage = (tex: WebGLTexture, src: string, updateSize: boolean) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (disposed) return;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        if (updateSize) {
          texWidth = img.naturalWidth || texWidth;
          texHeight = img.naturalHeight || texHeight;
        }
      };
      img.src = src;
    };

    const syncTexturesForViewport = (isDesktop: boolean) => {
      if (currentIsDesktop === isDesktop) return;
      currentIsDesktop = isDesktop;
      uploadImage(dayTex, isDesktop ? desktopDayPlate : mobileDayPlate, true);
      uploadImage(duskTex, isDesktop ? desktopDuskPlate : mobileDuskPlate, false);
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const pw = Math.max(1, Math.round(width * dpr));
      const ph = Math.max(1, Math.round(height * dpr));

      glCanvas.width = pw;
      glCanvas.height = ph;
      fxCanvas.width = pw;
      fxCanvas.height = ph;
      gl.viewport(0, 0, pw, ph);
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncTexturesForViewport(window.innerWidth >= 960);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const handleScroll = () => {
      pointerRef.current.scroll = Math.min(window.scrollY / 600, 1);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Partículas atmosféricas: pétalos, hojas pequeñas, vapor del café y motas luminosas
    const petalCount = window.innerWidth >= 960 ? 18 : 11;
    const petals: Petal[] = Array.from({ length: petalCount }, (_, i) => ({
      x: width * (0.35 + ((i * 31) % 68) / 100),
      y: height * (((i * 23) % 86) / 100),
      rx: 3.2 + (i % 4) * 1.05,
      ry: 1.7 + (i % 3) * 0.65,
      vx: -0.26 - (i % 4) * 0.08,
      vy: 0.2 + (i % 3) * 0.08,
      angle: (i * 0.85) % (Math.PI * 2),
      spin: 0.008 + (i % 3) * 0.005,
      phase: i * 1.4,
      alpha: 0.56 + (i % 4) * 0.09,
      isLeaf: i % 5 === 0,
    }));

    const steamWisps: SteamWisp[] = Array.from({ length: 7 }, (_, i) => ({
      age: (i / 7) * 3.8,
      life: 3.4 + (i % 3) * 0.55,
      drift: (i % 2 === 0 ? 1 : -1) * (4 + (i % 3) * 2.5),
      size: 6 + (i % 3) * 3,
      phase: i * 1.7,
    }));

    const fireflies: Firefly[] = Array.from({ length: 14 }, (_, i) => ({
      x: width * (0.08 + ((i * 43) % 86) / 100),
      y: height * (0.56 + ((i * 19) % 30) / 100),
      vx: ((i % 2 === 0 ? 1 : -1) * (0.08 + (i % 3) * 0.04)),
      vy: -0.04 - (i % 3) * 0.025,
      phase: i * 1.9,
      radius: 1.4 + (i % 3) * 0.7,
    }));

    let rafId = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!document.hidden) {
        const reduced = reducedRef.current;
        const isDesktop = window.innerWidth >= 960;

        // Suavizado de tema Día <-> Atardecer en GPU
        const targetTheme = themeTargetRef.current;
        if (reduced) {
          smoothTheme = targetTheme;
        } else {
          smoothTheme += (targetTheme - smoothTheme) * Math.min(1, dt * 4.5);
          if (Math.abs(targetTheme - smoothTheme) < 0.002) smoothTheme = targetTheme;
        }

        // Suavizado con resorte del puntero para desplazamiento orgánico del pasto/ramas
        const ptr = pointerRef.current;
        const prevX = ptr.x;
        const prevY = ptr.y;
        ptr.x += (ptr.targetX - ptr.x) * Math.min(1, dt * 7.5);
        ptr.y += (ptr.targetY - ptr.y) * Math.min(1, dt * 7.5);
        const instVx = (ptr.x - prevX) / Math.max(dt, 0.008);
        const instVy = (ptr.y - prevY) / Math.max(dt, 0.008);
        ptr.vx = ptr.vx * 0.86 + Math.max(-1.6, Math.min(1.6, instVx * 0.05)) * 0.14;
        ptr.vy = ptr.vy * 0.86 + Math.max(-1.6, Math.min(1.6, instVy * 0.05)) * 0.14;

        // --- PASO 1: Dibujar pintura viva en WebGL2 ---
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, dayTex);
        gl.uniform1i(uDayTex, 0);

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, duskTex);
        gl.uniform1i(uDuskTex, 1);

        gl.uniform1f(uTheme, smoothTheme);
        gl.uniform1f(uTime, now * 0.001);
        gl.uniform1f(uDesktop, isDesktop ? 1.0 : 0.0);
        gl.uniform1f(uMotion, reduced ? 0.0 : 1.0);
        gl.uniform2f(uMouse, ptr.x, ptr.y);
        gl.uniform2f(uMouseVel, ptr.vx, ptr.vy);
        gl.uniform1f(uScroll, ptr.scroll);
        gl.uniform2f(uTexSize, texWidth, texHeight);
        gl.uniform2f(uCanvasSize, width, height);

        gl.drawArrays(gl.TRIANGLES, 0, 6);

        // --- PASO 2: Capa Canvas 2D (humo/vapor de café, luces, pétalos, hojas y motas) ---
        fxCtx.clearRect(0, 0, width, height);

        if (!reduced) {
          const duskMix = smoothTheme;

          // 2a. Vapor orgánico saliendo de la taza de café (visible en Día y cálido en Atardecer)
          const mugX = isDesktop ? width * 0.941 : width * 0.876;
          const mugY = isDesktop ? height * 0.742 : height * 0.722;
          for (const wisp of steamWisps) {
            wisp.age += dt;
            if (wisp.age >= wisp.life) wisp.age = 0;
            const t = wisp.age / wisp.life;
            const alpha = Math.sin(t * Math.PI) * (0.28 - duskMix * 0.04);
            const curlX =
              Math.sin(t * 4.4 + wisp.phase + now * 0.0009) * (6 + t * 11) +
              wisp.drift * t +
              ptr.vx * 18 * t;
            const riseY = -t * (isDesktop ? 56 : 44);
            const r = wisp.size * (0.65 + t * 1.45);
            const sx = mugX + curlX;
            const sy = mugY + riseY;

            const steamGrad = fxCtx.createRadialGradient(sx, sy, 0.5, sx, sy, r);
            const steamRgb = duskMix > 0.5 ? '248, 224, 190' : '255, 252, 245';
            steamGrad.addColorStop(0, `rgba(${steamRgb}, ${alpha})`);
            steamGrad.addColorStop(1, `rgba(${steamRgb}, 0)`);
            fxCtx.fillStyle = steamGrad;
            fxCtx.beginPath();
            fxCtx.arc(sx, sy, r, 0, Math.PI * 2);
            fxCtx.fill();
          }

          // 2b. Luces vivas en Atardecer (farol parpadeante, faro costero y ventanas del pueblo)
          if (duskMix > 0.04) {
            const flicker =
              0.86 +
              Math.sin(now * 0.0042) * 0.07 +
              Math.sin(now * 0.011) * 0.05 +
              Math.cos(now * 0.0023) * 0.04;
            const lx = isDesktop ? width * 0.978 : width * 0.954;
            const ly = isDesktop ? height * 0.742 : height * 0.715;
            const lr = (isDesktop ? width * 0.105 : width * 0.19) * flicker;

            const lanternGrad = fxCtx.createRadialGradient(lx, ly, 2, lx, ly, lr);
            lanternGrad.addColorStop(0, `rgba(255, 218, 134, ${0.42 * duskMix * flicker})`);
            lanternGrad.addColorStop(0.38, `rgba(238, 158, 68, ${0.18 * duskMix * flicker})`);
            lanternGrad.addColorStop(1, 'rgba(238, 158, 68, 0)');
            fxCtx.fillStyle = lanternGrad;
            fxCtx.beginPath();
            fxCtx.arc(lx, ly, lr, 0, Math.PI * 2);
            fxCtx.fill();

            // Faro costero respirando con suavidad
            const bx = isDesktop ? width * 0.768 : width * 0.842;
            const by = isDesktop ? height * 0.464 : height * 0.482;
            const bPulse = 0.52 + Math.sin(now * 0.0028) * 0.48;
            const br = (isDesktop ? 24 : 16) * (0.85 + bPulse * 0.3);
            const beaconGrad = fxCtx.createRadialGradient(bx, by, 1, bx, by, br);
            beaconGrad.addColorStop(0, `rgba(255, 244, 204, ${0.65 * duskMix * bPulse})`);
            beaconGrad.addColorStop(1, 'rgba(255, 224, 150, 0)');
            fxCtx.fillStyle = beaconGrad;
            fxCtx.beginPath();
            fxCtx.arc(bx, by, br, 0, Math.PI * 2);
            fxCtx.fill();

            // Destellos cálidos sutiles en ventanas del pueblo
            const villageLights = isDesktop
              ? [
                  [0.865, 0.532],
                  [0.885, 0.528],
                  [0.955, 0.512],
                  [0.974, 0.525],
                ]
              : [
                  [0.715, 0.518],
                  [0.765, 0.506],
                  [0.915, 0.512],
                  [0.96, 0.522],
                ];
            villageLights.forEach(([vx, vy], idx) => {
              const tw = 0.45 + Math.sin(now * 0.0022 + idx * 2.1) * 0.55;
              const wx = width * vx;
              const wy = height * vy;
              const wg = fxCtx.createRadialGradient(wx, wy, 0.5, wx, wy, 7);
              wg.addColorStop(0, `rgba(255, 222, 148, ${0.42 * duskMix * tw})`);
              wg.addColorStop(1, 'rgba(255, 200, 110, 0)');
              fxCtx.fillStyle = wg;
              fxCtx.beginPath();
              fxCtx.arc(wx, wy, 7, 0, Math.PI * 2);
              fxCtx.fill();
            });
          }

          // 2c. Motas de luz solar (Día) o luciérnagas cálidas (Atardecer) sobre la pradera
          for (const f of fireflies) {
            f.x += f.vx + Math.sin(now * 0.001 + f.phase) * 0.14;
            f.y += f.vy + Math.cos(now * 0.0013 + f.phase) * 0.08;
            if (f.y < height * 0.48 || f.x < 0 || f.x > width) {
              f.x = width * (0.06 + Math.random() * 0.88);
              f.y = height * (0.68 + Math.random() * 0.22);
            }
            const glow = 0.35 + Math.sin(now * 0.0028 + f.phase) * 0.65;
            const r = f.radius * (duskMix > 0.5 ? 2.6 : 1.7);
            const g = fxCtx.createRadialGradient(f.x, f.y, 0.2, f.x, f.y, r * 2.4);
            if (duskMix > 0.5) {
              g.addColorStop(0, `rgba(255, 218, 128, ${0.58 * glow * duskMix})`);
              g.addColorStop(1, 'rgba(255, 180, 80, 0)');
            } else {
              g.addColorStop(0, `rgba(255, 249, 232, ${0.32 * glow * (1 - duskMix)})`);
              g.addColorStop(1, 'rgba(255, 245, 210, 0)');
            }
            fxCtx.fillStyle = g;
            fxCtx.beginPath();
            fxCtx.arc(f.x, f.y, r * 2.4, 0, Math.PI * 2);
            fxCtx.fill();
          }

          // 2d. Pétalos de cerezo y hojitas que reaccionan a la brisa y al paso del cursor
          const cursorPxX = ptr.x * width;
          const cursorPxY = ptr.y * height;

          for (const p of petals) {
            const dx = p.x - cursorPxX;
            const dy = p.y - cursorPxY;
            const d2 = dx * dx + dy * dy;
            if (d2 < 14000 && d2 > 4) {
              const force = (1 - d2 / 14000) * 0.45;
              const inv = 1 / Math.sqrt(d2);
              p.x += (dx * inv * force + ptr.vx * 3.5);
              p.y += (dy * inv * force + ptr.vy * 3.5);
            }

            const sway = Math.sin(now * 0.0014 + p.phase) * 0.36;
            p.x += p.vx + sway * 0.45;
            p.y += p.vy + Math.cos(now * 0.0011 + p.phase) * 0.08;
            p.angle += p.spin;

            if (p.y > height * 0.88 || p.x < -24) {
              p.x = width * (0.48 + Math.random() * 0.54);
              p.y = -10 - Math.random() * 28;
            }

            // Desvanecer suavemente los pétalos cerca del borde inferior para respetar la transición limpia
            const edgeFade = p.y > height * 0.78 ? Math.max(0, 1 - (p.y - height * 0.78) / (height * 0.12)) : 1;
            const a = p.alpha * edgeFade;
            if (a <= 0.02) continue;

            fxCtx.save();
            fxCtx.translate(p.x, p.y);
            fxCtx.rotate(p.angle);
            if (p.isLeaf) {
              fxCtx.fillStyle =
                duskMix > 0.5
                  ? `rgba(116, 132, 92, ${a * 0.85})`
                  : `rgba(122, 146, 86, ${a * 0.9})`;
            } else {
              fxCtx.fillStyle =
                duskMix > 0.5
                  ? `rgba(248, 200, 180, ${a * 0.85})`
                  : `rgba(250, 232, 230, ${a})`;
            }
            fxCtx.beginPath();
            fxCtx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
            fxCtx.fill();
            fxCtx.restore();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', handleScroll);
      gl.deleteTexture(dayTex);
      gl.deleteTexture(duskTex);
      gl.deleteBuffer(quadBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    pointerRef.current.targetX = (e.clientX - rect.left) / Math.max(rect.width, 1);
    pointerRef.current.targetY = (e.clientY - rect.top) / Math.max(rect.height, 1);
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = 0.5;
    pointerRef.current.targetY = 0.5;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="absolute inset-0 z-0 h-full w-full"
    >
      {fallbackMode ? (
        <div className="hero-alpha-mask absolute inset-0 h-full w-full">
          <img
            src={mobileDayPlate}
            alt={altText}
            className="h-full w-full object-cover object-center min-[960px]:hidden"
          />
          <img
            src={mobileDuskPlate}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 min-[960px]:hidden ${
              theme === 'dusk' ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <img
            src={desktopDayPlate}
            alt={altText}
            className="hidden h-full w-full object-cover object-right-bottom min-[960px]:block"
          />
          <img
            src={desktopDuskPlate}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 hidden h-full w-full object-cover object-right-bottom transition-opacity duration-700 min-[960px]:block ${
              theme === 'dusk' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      ) : (
        <>
          <canvas
            ref={glCanvasRef}
            role="img"
            aria-label={altText}
            className="absolute inset-0 h-full w-full"
          />
          <canvas
            ref={fxCanvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          />
        </>
      )}
    </div>
  );
}
