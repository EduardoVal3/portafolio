import { useEffect, useRef, useState } from 'react';
import type { Theme } from '../data/portfolio';
import {
  BG_FS,
  DISSOLVE_FS,
  FG_FS,
  FULLSCREEN_VS,
  PETAL_FS,
  PETAL_VS,
  computeQuadToUnitHomography,
  drawLaptopScreen,
  type PlateCalibration,
} from './heroShaders';

import desktopDayBack from '../../assets/plates/hero/desktop-day-back.webp';
import desktopDayFront from '../../assets/plates/hero/desktop-day-front.webp';
import desktopDuskBack from '../../assets/plates/hero/desktop-dusk-back.webp';
import desktopDuskFront from '../../assets/plates/hero/desktop-dusk-front.webp';
import desktopMattes from '../../assets/plates/hero/desktop-mattes.webp';
import desktopLife from '../../assets/plates/hero/desktop-life.webp';

import mobileDayBack from '../../assets/plates/hero/mobile-day-back.webp';
import mobileDayFront from '../../assets/plates/hero/mobile-day-front.webp';
import mobileDuskBack from '../../assets/plates/hero/mobile-dusk-back.webp';
import mobileDuskFront from '../../assets/plates/hero/mobile-dusk-front.webp';
import mobileMattes from '../../assets/plates/hero/mobile-mattes.webp';
import mobileLife from '../../assets/plates/hero/mobile-life.webp';

import cloudsSprite from '../../assets/plates/hero/clouds.webp';

interface LivingHeroStageProps {
  theme: Theme;
  reducedMotion: boolean;
  altText: string;
}

const DESKTOP_CALIBRATION: PlateCalibration = {
  laptopQuad: [
    [0.8285, 0.7435],
    [0.9015, 0.7185],
    [0.9145, 0.8095],
    [0.8415, 0.8400],
  ],
  mugRim: [0.941, 0.768],
  lanternPos: [0.980, 0.742],
  bayEllipse: [0.768, 0.556, 0.132, 0.040],
  sunPos: [0.858, 0.352],
  lighthousePos: [0.768, 0.464],
  villageBox: [0.835, 0.495, 1.0, 0.568],
  petalSpawn: [0.46, -0.02, 0.98, 0.22],
  coverAnchor: [1.0, 1.0],
  bottomFadeStart: 0.968,
};

const MOBILE_CALIBRATION: PlateCalibration = {
  laptopQuad: [
    [0.646, 0.720],
    [0.799, 0.697],
    [0.822, 0.780],
    [0.672, 0.811],
  ],
  mugRim: [0.878, 0.742],
  lanternPos: [0.962, 0.725],
  bayEllipse: [0.495, 0.542, 0.285, 0.044],
  sunPos: [0.918, 0.342],
  lighthousePos: [0.844, 0.483],
  villageBox: [0.655, 0.480, 1.0, 0.545],
  petalSpawn: [0.38, -0.02, 0.98, 0.20],
  coverAnchor: [0.5, 1.0],
  bottomFadeStart: 0.968,
};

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

function linkProgram(gl: WebGL2RenderingContext, vsSrc: string, fsSrc: string): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
  const prog = gl.createProgram();
  if (!prog) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function createPlaceholderTexture(gl: WebGL2RenderingContext, rgba: [number, number, number, number]): WebGLTexture | null {
  const tex = gl.createTexture();
  if (!tex) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(rgba));
  return tex;
}

// Datos determinísticos de pétalos [rx, ry, depth z, phase ph] (semilla LCG fija para 0 jitter)
function createPetalData(count: number): Float32Array {
  const arr = new Float32Array(count * 4);
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < count; i++) {
    arr[i * 4 + 0] = rand();
    arr[i * 4 + 1] = rand();
    arr[i * 4 + 2] = rand();
    arr[i * 4 + 3] = rand();
  }
  return arr;
}

// Mapea coordenadas normalizadas de pantalla [0,1]² hacia UV bloqueado del plate (espejo exacto de coverUv)
function screenToPlateUv(
  sx: number,
  sy: number,
  canvasW: number,
  canvasH: number,
  texW: number,
  texH: number,
  anchor: readonly [number, number],
  overscan: number
): [number, number] {
  const canvasAspect = canvasW / Math.max(canvasH, 1);
  const texAspect = texW / Math.max(texH, 1);
  let cx = (sx - 0.5) / overscan + 0.5;
  let cy = (sy - 0.5) / overscan + 0.5;
  if (canvasAspect > texAspect) {
    const scale = texAspect / canvasAspect;
    cy = (cy - anchor[1]) * scale + anchor[1];
  } else {
    const scale = canvasAspect / texAspect;
    cx = (cx - anchor[0]) * scale + anchor[0];
  }
  return [cx, cy];
}

// simplificacion: pipeline WebGL2 de 4 pases (paisaje limpio, primer plano + pantalla 3x3, pétalos GPU y fundido inferior)
// sin librerías 3D; suficiente para 60fps estables en móvil/desktop y fácil de ampliar añadiendo nuevas máscaras RGB.
export function LivingHeroStage({ theme, reducedMotion, altText }: LivingHeroStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  const themeTargetRef = useRef(theme === 'dusk' ? 1 : 0);
  const reducedRef = useRef(reducedMotion);
  const kickRenderRef = useRef<(() => void) | null>(null);

  const pointerRef = useRef({
    normX: 0,
    normY: 0,
    camX: 0,
    camY: 0,
    plateX: 0.5,
    plateY: 0.5,
    breezeX: 0.5,
    breezeY: 0.5,
    velX: 0,
    velY: 0,
    active: false,
    isTouch: false,
    // Estado táctil exclusivo de móvil por recorte (solo árbol o solo picnic; fondo quieto)
    mobileDragTarget: null as 'tree' | 'picnic' | null,
    treeTargetX: 0,
    treeTargetY: 0,
    treeShiftX: 0,
    treeShiftY: 0,
    treeHoldUntil: 0,
    picnicTargetX: 0,
    picnicTargetY: 0,
    picnicShiftX: 0,
    picnicShiftY: 0,
    picnicHoldUntil: 0,
  });

  // Mapa ligero en CPU de mobile-mattes para hit-test exacto al píxel de los recortes en móvil
  const matteHitRef = useRef<{ data: Uint8ClampedArray; w: number; h: number } | null>(null);

  themeTargetRef.current = theme === 'dusk' ? 1 : 0;
  reducedRef.current = reducedMotion;

  useEffect(() => {
    kickRenderRef.current?.();
  }, [theme, reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    });
    if (!gl) {
      setFallbackMode(true);
      return;
    }

    const bgProg = linkProgram(gl, FULLSCREEN_VS, BG_FS);
    const fgProg = linkProgram(gl, FULLSCREEN_VS, FG_FS);
    const petalProg = linkProgram(gl, PETAL_VS, PETAL_FS);
    const dissolveProg = linkProgram(gl, FULLSCREEN_VS, DISSOLVE_FS);
    if (!bgProg || !fgProg || !petalProg || !dissolveProg) {
      setFallbackMode(true);
      return;
    }

    // Geometría fullscreen quad + buffer de pétalos GPU
    const quadVao = gl.createVertexArray();
    const quadBuf = gl.createBuffer();
    gl.bindVertexArray(quadVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const bgPosLoc = gl.getAttribLocation(bgProg, 'aPos');
    gl.enableVertexAttribArray(bgPosLoc);
    gl.vertexAttribPointer(bgPosLoc, 2, gl.FLOAT, false, 0, 0);

    const maxPetals = 44;
    const petalVao = gl.createVertexArray();
    const petalBuf = gl.createBuffer();
    gl.bindVertexArray(petalVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, petalBuf);
    gl.bufferData(gl.ARRAY_BUFFER, createPetalData(maxPetals), gl.STATIC_DRAW);
    const petalLoc = gl.getAttribLocation(petalProg, 'aPetal');
    gl.enableVertexAttribArray(petalLoc);
    gl.vertexAttribPointer(petalLoc, 4, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    // Uniforms cacheados por programa
    const bgU = {
      uBackDay: gl.getUniformLocation(bgProg, 'uBackDay'),
      uBackDusk: gl.getUniformLocation(bgProg, 'uBackDusk'),
      uLife: gl.getUniformLocation(bgProg, 'uLife'),
      uClouds: gl.getUniformLocation(bgProg, 'uClouds'),
      uMode: gl.getUniformLocation(bgProg, 'uMode'),
      uTime: gl.getUniformLocation(bgProg, 'uTime'),
      uStill: gl.getUniformLocation(bgProg, 'uStill'),
      uMobileBoost: gl.getUniformLocation(bgProg, 'uMobileBoost'),
      uCam: gl.getUniformLocation(bgProg, 'uCam'),
      uBreezePos: gl.getUniformLocation(bgProg, 'uBreezePos'),
      uBreezeVel: gl.getUniformLocation(bgProg, 'uBreezeVel'),
      uCanvasSize: gl.getUniformLocation(bgProg, 'uCanvasSize'),
      uTexSize: gl.getUniformLocation(bgProg, 'uTexSize'),
      uAnchor: gl.getUniformLocation(bgProg, 'uAnchor'),
      uOverscan: gl.getUniformLocation(bgProg, 'uOverscan'),
      uBay: gl.getUniformLocation(bgProg, 'uBay'),
      uSun: gl.getUniformLocation(bgProg, 'uSun'),
      uLighthouse: gl.getUniformLocation(bgProg, 'uLighthouse'),
      uVillage: gl.getUniformLocation(bgProg, 'uVillage'),
      uLantern: gl.getUniformLocation(bgProg, 'uLantern'),
      uAspect: gl.getUniformLocation(bgProg, 'uAspect'),
    };

    const fgU = {
      uFrontDay: gl.getUniformLocation(fgProg, 'uFrontDay'),
      uFrontDusk: gl.getUniformLocation(fgProg, 'uFrontDusk'),
      uMattes: gl.getUniformLocation(fgProg, 'uMattes'),
      uScreen: gl.getUniformLocation(fgProg, 'uScreen'),
      uLapH: gl.getUniformLocation(fgProg, 'uLapH'),
      uMode: gl.getUniformLocation(fgProg, 'uMode'),
      uTime: gl.getUniformLocation(fgProg, 'uTime'),
      uStill: gl.getUniformLocation(fgProg, 'uStill'),
      uMobileBoost: gl.getUniformLocation(fgProg, 'uMobileBoost'),
      uCam: gl.getUniformLocation(fgProg, 'uCam'),
      uTreeShift: gl.getUniformLocation(fgProg, 'uTreeShift'),
      uPicnicShift: gl.getUniformLocation(fgProg, 'uPicnicShift'),
      uBreezePos: gl.getUniformLocation(fgProg, 'uBreezePos'),
      uBreezeVel: gl.getUniformLocation(fgProg, 'uBreezeVel'),
      uCanvasSize: gl.getUniformLocation(fgProg, 'uCanvasSize'),
      uTexSize: gl.getUniformLocation(fgProg, 'uTexSize'),
      uAnchor: gl.getUniformLocation(fgProg, 'uAnchor'),
      uOverscan: gl.getUniformLocation(fgProg, 'uOverscan'),
      uMugRim: gl.getUniformLocation(fgProg, 'uMugRim'),
      uLantern: gl.getUniformLocation(fgProg, 'uLantern'),
      uAspect: gl.getUniformLocation(fgProg, 'uAspect'),
    };

    const pU = {
      uTime: gl.getUniformLocation(petalProg, 'uTime'),
      uAspect: gl.getUniformLocation(petalProg, 'uAspect'),
      uCam: gl.getUniformLocation(petalProg, 'uCam'),
      uBreezePos: gl.getUniformLocation(petalProg, 'uBreezePos'),
      uBreezeVel: gl.getUniformLocation(petalProg, 'uBreezeVel'),
      uCanvasSize: gl.getUniformLocation(petalProg, 'uCanvasSize'),
      uTexSize: gl.getUniformLocation(petalProg, 'uTexSize'),
      uAnchor: gl.getUniformLocation(petalProg, 'uAnchor'),
      uOverscan: gl.getUniformLocation(petalProg, 'uOverscan'),
      uSpawn: gl.getUniformLocation(petalProg, 'uSpawn'),
      uPxScale: gl.getUniformLocation(petalProg, 'uPxScale'),
      uMode: gl.getUniformLocation(petalProg, 'uMode'),
    };

    const dU = {
      uBottomStart: gl.getUniformLocation(dissolveProg, 'uBottomStart'),
    };

    // Texturas GPU
    const texBackDay = createPlaceholderTexture(gl, [239, 232, 220, 255]);
    const texBackDusk = createPlaceholderTexture(gl, [22, 27, 36, 255]);
    const texFrontDay = createPlaceholderTexture(gl, [239, 232, 220, 255]);
    const texFrontDusk = createPlaceholderTexture(gl, [22, 27, 36, 255]);
    const texMattes = createPlaceholderTexture(gl, [0, 0, 0, 255]);
    const texLife = createPlaceholderTexture(gl, [0, 0, 0, 255]);
    const texClouds = createPlaceholderTexture(gl, [255, 255, 255, 0]);
    const texScreen = createPlaceholderTexture(gl, [18, 24, 34, 255]);

    if (
      !texBackDay || !texBackDusk || !texFrontDay || !texFrontDusk ||
      !texMattes || !texLife || !texClouds || !texScreen
    ) {
      setFallbackMode(true);
      return;
    }

    // Mipmaps habilitados en uScreen para bloom realista y resplandor sobre el teclado
    gl.bindTexture(gl.TEXTURE_2D, texScreen);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    // Canvas offscreen 2D para la pantalla viva del portátil (512×320)
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 512;
    screenCanvas.height = 320;
    const screenCtx = screenCanvas.getContext('2d');

    const desktopLapH = computeQuadToUnitHomography(DESKTOP_CALIBRATION.laptopQuad);
    const mobileLapH = computeQuadToUnitHomography(MOBILE_CALIBRATION.laptopQuad);

    let disposed = false;
    let isDesktop = window.innerWidth >= 960;
    let loadedBreakpoint: boolean | null = null;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let texWidth = isDesktop ? 1376 : 896;
    let texHeight = isDesktop ? 768 : 1200;

    let dayReadyCount = 0;
    let duskReadyCount = 0;
    let cloudsLoaded = false;
    let duskRequested = false;
    let smoothMode = themeTargetRef.current;
    let inViewport = true;
    let rafId = 0;
    let lastTime = performance.now();
    let lastScreenDraw = -1;
    let idleHandle: number | null = null;

    const uploadImg = (
      tex: WebGLTexture,
      src: string,
      onDone?: (w: number, h: number, img: HTMLImageElement) => void
    ) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (disposed) return;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        onDone?.(img.naturalWidth, img.naturalHeight, img);
        scheduleDraw();
      };
      img.src = src;
    };

    const loadDuskPair = (desktop: boolean) => {
      if (duskRequested) return;
      duskRequested = true;
      uploadImg(texBackDusk, desktop ? desktopDuskBack : mobileDuskBack, () => {
        duskReadyCount += 1;
        if (duskReadyCount >= 2 && dayReadyCount >= 4) setCanvasReady(true);
      });
      uploadImg(texFrontDusk, desktop ? desktopDuskFront : mobileDuskFront, () => {
        duskReadyCount += 1;
        if (duskReadyCount >= 2 && dayReadyCount >= 4) setCanvasReady(true);
      });
    };

    const loadBreakpointAssets = (desktop: boolean) => {
      if (loadedBreakpoint === desktop) return;
      loadedBreakpoint = desktop;
      dayReadyCount = 0;
      duskReadyCount = 0;
      duskRequested = false;
      texWidth = desktop ? 1376 : 896;
      texHeight = desktop ? 768 : 1200;

      const onDayPart = () => {
        dayReadyCount += 1;
        if (dayReadyCount >= 4) {
          if (themeTargetRef.current < 0.5 || duskReadyCount >= 2) {
            setCanvasReady(true);
          }
          // Precarga en idle del tema Atardecer para transición instantánea al pulsar el toggle
          if (!duskRequested) {
            const win = window as Window & {
              requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
            };
            if (typeof win.requestIdleCallback === 'function') {
              idleHandle = win.requestIdleCallback(() => loadDuskPair(desktop), { timeout: 1800 });
            } else {
              idleHandle = window.setTimeout(() => loadDuskPair(desktop), 600);
            }
          }
        }
      };

      uploadImg(texBackDay, desktop ? desktopDayBack : mobileDayBack, (w, h) => {
        texWidth = w || texWidth;
        texHeight = h || texHeight;
        onDayPart();
      });
      uploadImg(texFrontDay, desktop ? desktopDayFront : mobileDayFront, onDayPart);
      uploadImg(texMattes, desktop ? desktopMattes : mobileMattes, (_w, _h, img) => {
        // En móvil cacheamos una miniatura del matte RGB para hit-test exacto al píxel (R=picnic, G=árbol)
        if (!desktop) {
          const hitW = 224;
          const hitH = 300;
          const hc = document.createElement('canvas');
          hc.width = hitW;
          hc.height = hitH;
          const hctx = hc.getContext('2d');
          if (hctx) {
            hctx.drawImage(img, 0, 0, hitW, hitH);
            matteHitRef.current = {
              data: hctx.getImageData(0, 0, hitW, hitH).data,
              w: hitW,
              h: hitH,
            };
          }
        }
        onDayPart();
      });
      uploadImg(texLife, desktop ? desktopLife : mobileLife, onDayPart);

      if (!cloudsLoaded) {
        cloudsLoaded = true;
        uploadImg(texClouds, cloudsSprite);
      }

      // Si el usuario abrió la página ya en Atardecer, cargar Atardecer de inmediato
      if (themeTargetRef.current > 0.5) {
        loadDuskPair(desktop);
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      pointerRef.current.isTouch = isTouch;

      // Presupuesto de píxeles acotado (<= 3.8M px) igual que Impeccable para 60fps en pantallas 4K/Retina
      const maxDpr = isTouch ? 1.5 : 2.0;
      const budgetDpr = Math.sqrt(3_800_000 / Math.max(width * height, 1));
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr, budgetDpr);

      const pw = Math.max(1, Math.round(width * dpr));
      const ph = Math.max(1, Math.round(height * dpr));
      canvas.width = pw;
      canvas.height = ph;
      gl.viewport(0, 0, pw, ph);

      isDesktop = window.innerWidth >= 960;
      loadBreakpointAssets(isDesktop);
      scheduleDraw();
    };

    const drawFrame = (now: number) => {
      rafId = 0;
      if (disposed) return;

      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;

      const reduced = reducedRef.current;
      const targetMode = themeTargetRef.current;
      if (targetMode > 0.5 && !duskRequested) {
        loadDuskPair(isDesktop);
      }

      // Solo cruzar hacia Atardecer cuando sus texturas estén listas (cero parpadeo oscuro)
      const effectiveTarget = targetMode > 0.5 && duskReadyCount < 2 ? 0 : targetMode;
      if (reduced) {
        smoothMode = effectiveTarget;
      } else {
        smoothMode += (effectiveTarget - smoothMode) * Math.min(1, dt * 3.8);
        if (Math.abs(effectiveTarget - smoothMode) < 0.0015) smoothMode = effectiveTarget;
      }
      // Smoothstep cúbico para una transición Día <-> Atardecer orgánica
      const modeEase = smoothMode * smoothMode * (3 - 2 * smoothMode);

      const t = reduced ? 12.0 : now * 0.001;
      const ptr = pointerRef.current;
      const cal = isDesktop ? DESKTOP_CALIBRATION : MOBILE_CALIBRATION;
      const overscan = reduced ? 1.0 : 1.035;
      const mobileBoost = isDesktop ? 1.0 : 1.85;

      // Paralaje:
      // - Desktop: paralaje multicapa por cursor + respiración sutil (cero clic)
      // - Móvil: fondo quieto en reposo; solo el recorte tocado/arrastrado (árbol o picnic) se desliza y retorna sedosamente
      if (reduced) {
        ptr.camX = 0;
        ptr.camY = 0;
        ptr.velX = 0;
        ptr.velY = 0;
        ptr.treeShiftX = 0;
        ptr.treeShiftY = 0;
        ptr.picnicShiftX = 0;
        ptr.picnicShiftY = 0;
      } else if (isDesktop) {
        const breathX = 0.2 * Math.sin(t * 0.14);
        const breathY = 0.2 * Math.sin(t * 0.105 + 1.1);
        const targetCamX = (ptr.normX * 0.82 + breathX) * 0.011;
        const targetCamY = (ptr.normY * 0.82 + breathY) * 0.0065;
        const camRate = Math.min(1, dt * 2.5);
        ptr.camX += (targetCamX - ptr.camX) * camRate;
        ptr.camY += (targetCamY - ptr.camY) * camRate;

        // En desktop los desplazamientos aislados de móvil vuelven a 0
        ptr.treeShiftX = 0;
        ptr.treeShiftY = 0;
        ptr.picnicShiftX = 0;
        ptr.picnicShiftY = 0;

        // Brisa direccional amortiguada del cursor (decae limpiamente a 0 al detenerse)
        const prevBx = ptr.breezeX;
        const prevBy = ptr.breezeY;
        const follow = Math.min(1, dt * 9.5);
        ptr.breezeX += (ptr.plateX - ptr.breezeX) * follow;
        ptr.breezeY += (ptr.plateY - ptr.breezeY) * follow;
        const rawVx = ptr.active ? (ptr.breezeX - prevBx) / Math.max(dt, 0.008) : 0;
        const rawVy = ptr.active ? (ptr.breezeY - prevBy) / Math.max(dt, 0.008) : 0;
        const clampedVx = Math.max(-1.8, Math.min(1.8, rawVx));
        const clampedVy = Math.max(-1.8, Math.min(1.8, rawVy));
        const decay = Math.exp(-dt * 4.2);
        ptr.velX = ptr.velX * decay + clampedVx * (1 - decay);
        ptr.velY = ptr.velY * decay + clampedVy * (1 - decay);
      } else {
        // Móvil: fondo quieto en reposo (sin respiración de cámara ni brisa global al tocar vacío)
        ptr.camX = 0;
        ptr.camY = 0;
        ptr.velX *= Math.exp(-dt * 5.0);
        ptr.velY *= Math.exp(-dt * 5.0);

        // Retorno sedoso (~1.6s) cuando el usuario suelta el toque sobre árbol o picnic
        if (ptr.mobileDragTarget !== 'tree' && now > ptr.treeHoldUntil) {
          ptr.treeTargetX = 0;
          ptr.treeTargetY = 0;
        }
        if (ptr.mobileDragTarget !== 'picnic' && now > ptr.picnicHoldUntil) {
          ptr.picnicTargetX = 0;
          ptr.picnicTargetY = 0;
        }

        const treeRate = Math.min(1, dt * (ptr.mobileDragTarget === 'tree' ? 8.5 : 2.3));
        const picnicRate = Math.min(1, dt * (ptr.mobileDragTarget === 'picnic' ? 8.5 : 2.3));
        ptr.treeShiftX += (ptr.treeTargetX - ptr.treeShiftX) * treeRate;
        ptr.treeShiftY += (ptr.treeTargetY - ptr.treeShiftY) * treeRate;
        ptr.picnicShiftX += (ptr.picnicTargetX - ptr.picnicShiftX) * picnicRate;
        ptr.picnicShiftY += (ptr.picnicTargetY - ptr.picnicShiftY) * picnicRate;
      }

      // Actualizar pantalla viva del portátil a ~6fps (o una vez en reduced-motion)
      if (screenCtx && (lastScreenDraw < 0 || (!reduced && now - lastScreenDraw > 160) || reduced)) {
        lastScreenDraw = now;
        drawLaptopScreen(screenCtx, t, modeEase, reduced);
        gl.bindTexture(gl.TEXTURE_2D, texScreen);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, screenCanvas);
        gl.generateMipmap(gl.TEXTURE_2D);
      }

      const aspect = texWidth / Math.max(texHeight, 1);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      // --- PASE 1: Paisaje limpio (cielo, montañas, nubes pintadas, bahía, pueblo, faro y pasto vivo) ---
      gl.disable(gl.BLEND);
      gl.useProgram(bgProg);
      gl.bindVertexArray(quadVao);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texBackDay);
      gl.uniform1i(bgU.uBackDay, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texBackDusk);
      gl.uniform1i(bgU.uBackDusk, 1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, texLife);
      gl.uniform1i(bgU.uLife, 2);
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, texClouds);
      gl.uniform1i(bgU.uClouds, 3);

      gl.uniform1f(bgU.uMode, modeEase);
      gl.uniform1f(bgU.uTime, t);
      gl.uniform1f(bgU.uStill, reduced ? 1.0 : 0.0);
      gl.uniform1f(bgU.uMobileBoost, mobileBoost);
      gl.uniform2f(bgU.uCam, ptr.camX, ptr.camY);
      gl.uniform2f(bgU.uBreezePos, ptr.breezeX, ptr.breezeY);
      gl.uniform2f(bgU.uBreezeVel, ptr.velX, ptr.velY);
      gl.uniform2f(bgU.uCanvasSize, width, height);
      gl.uniform2f(bgU.uTexSize, texWidth, texHeight);
      gl.uniform2f(bgU.uAnchor, cal.coverAnchor[0], cal.coverAnchor[1]);
      gl.uniform1f(bgU.uOverscan, overscan);
      gl.uniform4f(bgU.uBay, cal.bayEllipse[0], cal.bayEllipse[1], cal.bayEllipse[2], cal.bayEllipse[3]);
      gl.uniform2f(bgU.uSun, cal.sunPos[0], cal.sunPos[1]);
      gl.uniform2f(bgU.uLighthouse, cal.lighthousePos[0], cal.lighthousePos[1]);
      gl.uniform4f(bgU.uVillage, cal.villageBox[0], cal.villageBox[1], cal.villageBox[2], cal.villageBox[3]);
      gl.uniform2f(bgU.uLantern, cal.lanternPos[0], cal.lanternPos[1]);
      gl.uniform1f(bgU.uAspect, aspect);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      // --- PASE 2: Rama de cerezo + primer plano sólido + pantalla 3×3 + vapor del café + farol ---
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(fgProg);
      gl.bindVertexArray(quadVao);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texFrontDay);
      gl.uniform1i(fgU.uFrontDay, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texFrontDusk);
      gl.uniform1i(fgU.uFrontDusk, 1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, texMattes);
      gl.uniform1i(fgU.uMattes, 2);
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, texScreen);
      gl.uniform1i(fgU.uScreen, 3);

      gl.uniformMatrix3fv(fgU.uLapH, false, isDesktop ? desktopLapH : mobileLapH);
      gl.uniform1f(fgU.uMode, modeEase);
      gl.uniform1f(fgU.uTime, t);
      gl.uniform1f(fgU.uStill, reduced ? 1.0 : 0.0);
      gl.uniform1f(fgU.uMobileBoost, mobileBoost);
      gl.uniform2f(fgU.uCam, ptr.camX, ptr.camY);
      gl.uniform2f(fgU.uTreeShift, ptr.treeShiftX, ptr.treeShiftY);
      gl.uniform2f(fgU.uPicnicShift, ptr.picnicShiftX, ptr.picnicShiftY);
      gl.uniform2f(fgU.uBreezePos, ptr.breezeX, ptr.breezeY);
      gl.uniform2f(fgU.uBreezeVel, ptr.velX, ptr.velY);
      gl.uniform2f(fgU.uCanvasSize, width, height);
      gl.uniform2f(fgU.uTexSize, texWidth, texHeight);
      gl.uniform2f(fgU.uAnchor, cal.coverAnchor[0], cal.coverAnchor[1]);
      gl.uniform1f(fgU.uOverscan, overscan);
      gl.uniform2f(fgU.uMugRim, cal.mugRim[0], cal.mugRim[1]);
      gl.uniform2f(fgU.uLantern, cal.lanternPos[0], cal.lanternPos[1]);
      gl.uniform1f(fgU.uAspect, aspect);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      // --- PASE 3: Pétalos de cerezo GPU con volteo 3D, bokeh y brisa del cursor ---
      if (!reduced) {
        const petalCount = isDesktop ? 42 : 24;
        gl.useProgram(petalProg);
        gl.bindVertexArray(petalVao);

        gl.uniform1f(pU.uTime, t);
        gl.uniform1f(pU.uAspect, aspect);
        gl.uniform2f(pU.uCam, ptr.camX, ptr.camY);
        gl.uniform2f(pU.uBreezePos, ptr.breezeX, ptr.breezeY);
        gl.uniform2f(pU.uBreezeVel, ptr.velX, ptr.velY);
        gl.uniform2f(pU.uCanvasSize, width, height);
        gl.uniform2f(pU.uTexSize, texWidth, texHeight);
        gl.uniform2f(pU.uAnchor, cal.coverAnchor[0], cal.coverAnchor[1]);
        gl.uniform1f(pU.uOverscan, overscan);
        gl.uniform4f(pU.uSpawn, cal.petalSpawn[0], cal.petalSpawn[1], cal.petalSpawn[2], cal.petalSpawn[3]);
        const pxBase = isDesktop ? Math.min(width, height) / 760 : Math.min(width, height) / 500;
        gl.uniform1f(pU.uPxScale, pxBase * dpr);
        gl.uniform1f(pU.uMode, modeEase);

        gl.drawArrays(gl.POINTS, 0, petalCount);
      }

      // --- PASE 4: Disolución pictórica inferior exacta en premultiplied alpha (cero línea divisora) ---
      gl.blendFunc(gl.ZERO, gl.SRC_ALPHA);
      gl.useProgram(dissolveProg);
      gl.bindVertexArray(quadVao);
      gl.uniform1f(dU.uBottomStart, cal.bottomFadeStart);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.bindVertexArray(null);

      // En reduced-motion no consumimos CPU en bucle continuo
      if (!reduced && inViewport && !document.hidden) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const scheduleDraw = () => {
      if (disposed || rafId) return;
      if (!inViewport || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(drawFrame);
    };

    kickRenderRef.current = () => {
      if (themeTargetRef.current > 0.5 && !duskRequested) {
        loadDuskPair(isDesktop);
      }
      scheduleDraw();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        inViewport = entries.some((e) => e.isIntersecting);
        if (inViewport) {
          scheduleDraw();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const onVisibility = () => {
      if (!document.hidden && inViewport) {
        scheduleDraw();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      disposed = true;
      kickRenderRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      if (idleHandle !== null) {
        const win = window as Window & { cancelIdleCallback?: (id: number) => void };
        if (typeof win.cancelIdleCallback === 'function') {
          win.cancelIdleCallback(idleHandle);
        } else {
          clearTimeout(idleHandle);
        }
      }
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      gl.deleteTexture(texBackDay);
      gl.deleteTexture(texBackDusk);
      gl.deleteTexture(texFrontDay);
      gl.deleteTexture(texFrontDusk);
      gl.deleteTexture(texMattes);
      gl.deleteTexture(texLife);
      gl.deleteTexture(texClouds);
      gl.deleteTexture(texScreen);
      gl.deleteBuffer(quadBuf);
      gl.deleteBuffer(petalBuf);
      gl.deleteVertexArray(quadVao);
      gl.deleteVertexArray(petalVao);
      gl.deleteProgram(bgProg);
      gl.deleteProgram(fgProg);
      gl.deleteProgram(petalProg);
      gl.deleteProgram(dissolveProg);
    };
  }, []);

  // Hit-test exacto sobre mobile-mattes (R=picnic, G=árbol de cerezo) para responder SOLO a esos recortes en móvil
  const hitTestMobileCutout = (px: number, py: number): 'tree' | 'picnic' | null => {
    const map = matteHitRef.current;
    if (!map) return null;
    const mx = Math.max(0, Math.min(map.w - 1, Math.round(px * (map.w - 1))));
    const my = Math.max(0, Math.min(map.h - 1, Math.round(py * (map.h - 1))));
    const idx = (my * map.w + mx) * 4;
    const r = map.data[idx];
    const g = map.data[idx + 1];
    if (r > 55) return 'picnic';
    if (g > 55) return 'tree';
    return null;
  };

  // Aplica desplazamiento suave de paralaje (idéntico al cursor de desktop) solo al recorte móvil tocado
  const applyMobileCutoutShift = (
    target: 'tree' | 'picnic',
    px: number,
    py: number,
    holdMs: number,
    isInitialTap: boolean
  ) => {
    const ptr = pointerRef.current;
    const cx = target === 'picnic' ? 0.66 : 0.70;
    const cy = target === 'picnic' ? 0.80 : 0.11;
    const rx = target === 'picnic' ? 0.32 : 0.28;
    const ry = target === 'picnic' ? 0.15 : 0.11;

    let dx = Math.max(-1, Math.min(1, (px - cx) / rx));
    let dy = Math.max(-1, Math.min(1, (py - cy) / ry));

    // Si el toque inicial cae justo en el centro del recorte, garantizar un empuje mínimo perceptible
    if (isInitialTap) {
      const mag = Math.hypot(dx, dy);
      if (mag < 0.55) {
        const nx = mag > 0.05 ? dx / mag : -0.82;
        const ny = mag > 0.05 ? dy / mag : -0.57;
        dx = nx * 0.75;
        dy = ny * 0.75;
      }
    }

    if (target === 'picnic') {
      ptr.picnicTargetX = dx * 0.016;
      ptr.picnicTargetY = dy * 0.011;
      ptr.picnicHoldUntil = performance.now() + holdMs;
    } else {
      ptr.treeTargetX = dx * 0.016;
      ptr.treeTargetY = dy * 0.011;
      ptr.treeHoldUntil = performance.now() + holdMs;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const isDesktop = window.innerWidth >= 960;
    const rect = containerRef.current.getBoundingClientRect();
    const sx = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const sy = (e.clientY - rect.top) / Math.max(rect.height, 1);
    const ptr = pointerRef.current;

    if (isDesktop) {
      if (e.pointerType !== 'mouse') return;
      ptr.normX = (sx - 0.5) * 2;
      ptr.normY = (sy - 0.5) * 2;
      const [px, py] = screenToPlateUv(
        sx,
        sy,
        rect.width,
        rect.height,
        1376,
        768,
        DESKTOP_CALIBRATION.coverAnchor,
        1.035
      );
      ptr.plateX = px;
      ptr.plateY = py;
      ptr.active = true;
      return;
    }

    // En móvil: solo sigue el dedo si el arrastre comenzó sobre el árbol o el picnic
    if (!ptr.mobileDragTarget) return;
    const [px, py] = screenToPlateUv(
      sx,
      sy,
      rect.width,
      rect.height,
      896,
      1200,
      MOBILE_CALIBRATION.coverAnchor,
      1.035
    );
    applyMobileCutoutShift(ptr.mobileDragTarget, px, py, 350, false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // En desktop los clics NO disparan ningún movimiento; interacción por clic/toque exclusiva de móvil
    if (reducedMotion || window.innerWidth >= 960 || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const sx = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const sy = (e.clientY - rect.top) / Math.max(rect.height, 1);
    const [px, py] = screenToPlateUv(
      sx,
      sy,
      rect.width,
      rect.height,
      896,
      1200,
      MOBILE_CALIBRATION.coverAnchor,
      1.035
    );

    const hit = hitTestMobileCutout(px, py);
    if (!hit) return;

    pointerRef.current.mobileDragTarget = hit;
    applyMobileCutoutShift(hit, px, py, 380, true);
  };

  const handlePointerUp = () => {
    const ptr = pointerRef.current;
    if (!ptr.mobileDragTarget) return;
    // Al soltar, el recorte retorna suavemente (~1.6s) a su posición de reposo
    if (ptr.mobileDragTarget === 'picnic') {
      ptr.picnicHoldUntil = performance.now() + 260;
    } else {
      ptr.treeHoldUntil = performance.now() + 260;
    }
    ptr.mobileDragTarget = null;
  };

  const handlePointerLeave = () => {
    const ptr = pointerRef.current;
    ptr.normX = 0;
    ptr.normY = 0;
    ptr.active = false;
    ptr.mobileDragTarget = null;
  };

  const stillOverscan = reducedMotion ? 'scale-100' : 'scale-[1.035]';

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      className="touch-pan-y absolute inset-0 z-0 h-full w-full"
    >
      {/* Pre-pintado LCP instantáneo (mismo encuadre y overscan que WebGL, sin flash oscuro inicial) */}
      <div
        className={`hero-alpha-mask absolute inset-0 h-full w-full transition-opacity duration-500 ${
          !fallbackMode && canvasReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <img
          src={mobileDayFront}
          alt={altText}
          fetchPriority="high"
          className={`h-full w-full object-cover object-bottom min-[960px]:hidden ${stillOverscan}`}
        />
        <img
          src={mobileDuskFront}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-bottom transition-opacity duration-700 min-[960px]:hidden ${stillOverscan} ${
            theme === 'dusk' ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <img
          src={desktopDayFront}
          alt={altText}
          fetchPriority="high"
          className={`hidden h-full w-full object-cover object-right-bottom min-[960px]:block ${stillOverscan}`}
        />
        <img
          src={desktopDuskFront}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 hidden h-full w-full object-cover object-right-bottom transition-opacity duration-700 min-[960px]:block ${stillOverscan} ${
            theme === 'dusk' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {!fallbackMode && (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={altText}
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
