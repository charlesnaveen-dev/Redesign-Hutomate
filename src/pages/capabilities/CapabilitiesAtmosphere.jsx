import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Continuous WebGL Atmospheric Environment for the Capabilities Page
 *
 * Layer 1 (Backdrop Shader):
 *   Smoothly diffuses #03040B (upper black), #080D25 (mid deep navy),
 *   #263C9B (bottom-left blue illumination), and #4335A0 (bottom-right
 *   blue-violet illumination) with subtle dithering + restrained grain,
 *   evolving smoothly into a lighter obsidian-graphite tone in the Capabilities zone.
 *
 * Layer 2 (Meaningful 3D Flow Contours):
 *   Six quiet, wide architectural horizon contours suspended in perspective space.
 *   Scroll progress glides the camera forward and tilts perspective cleanly from
 *   the Hero into the Capabilities section, preserving continuous spatial depth.
 */
const CapabilitiesAtmosphere = React.forwardRef(function CapabilitiesAtmosphere(_, ref) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    intro: 0,
    targetIntro: 1,
    heroProgress: 0,
    targetHeroProgress: 0,
    pageProgress: 0,
    targetPageProgress: 0,
    pointerX: 0,
    pointerY: 0,
  });
  const [fallbackActive, setFallbackActive] = useState(false);

  useImperativeHandle(ref, () => ({
    setHeroProgress(value) {
      stateRef.current.targetHeroProgress = THREE.MathUtils.clamp(value, 0, 1);
    },
    setPageProgress(value) {
      stateRef.current.targetPageProgress = THREE.MathUtils.clamp(value, 0, 1);
    },
    setIntroProgress(value) {
      stateRef.current.targetIntro = THREE.MathUtils.clamp(value, 0, 1);
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      stateRef.current.intro = 1;
      stateRef.current.targetIntro = 1;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setFallbackActive(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // -------------------------------------------------------------------------
    // 1. Atmospheric Backdrop Pass (Screen-space quad in ortho camera)
    // -------------------------------------------------------------------------
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const bgUniforms = {
      uTime: { value: 0 },
      uIntro: { value: reducedMotion ? 1 : 0 },
      uHeroProgress: { value: 0 },
      uPageProgress: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };

    const bgMaterial = new THREE.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: bgUniforms,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uIntro;
        uniform float uHeroProgress;
        uniform float uPageProgress;
        uniform vec2 uResolution;
        uniform vec2 uPointer;

        // Subtle film grain & triangular dithering to prevent dark-tone banding
        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        void main() {
          vec2 uv = vUv;
          float aspect = max(0.5, uResolution.x / max(1.0, uResolution.y));

          // Exact Hutomate atmospheric palette (in linear-friendly space)
          vec3 deepBlack  = vec3(0.0118, 0.0157, 0.0431); // #03040B
          vec3 deepNavy   = vec3(0.0314, 0.0510, 0.1451); // #080D25
          vec3 blueGlow   = vec3(0.1490, 0.2353, 0.6078); // #263C9B
          vec3 violetGlow = vec3(0.2627, 0.2078, 0.6275); // #4335A0
          vec3 graphite   = vec3(0.0620, 0.0720, 0.1140); // Evolved graphite tone for Capabilities

          // Vertical foundation: almost-black upper region -> deep navy through the middle
          float midField = smoothstep(0.92, 0.34, uv.y) * (1.0 - smoothstep(0.22, 0.0, uv.y) * 0.32);
          vec3 baseCol = mix(deepBlack, deepNavy, midField * 0.92);

          // Scroll evolution: deep navy shifts smoothly into lighter graphite across Capabilities,
          // then deepens subtly again toward the closing CTA
          float capZone = smoothstep(0.10, 0.34, uPageProgress) * (1.0 - smoothstep(0.76, 0.98, uPageProgress) * 0.55);
          baseCol = mix(baseCol, graphite, capZone * 0.78);

          // Restrained atmospheric drift for bottom-left blue & bottom-right blue-violet diffusion
          float driftX = sin(uTime * 0.12) * 0.02 + uPointer.x * 0.018;
          float driftY = cos(uTime * 0.10) * 0.015 + uPointer.y * 0.014;

          vec2 leftCenter = vec2(0.16 + driftX, 0.10 - uHeroProgress * 0.16 + driftY);
          vec2 rightCenter = vec2(0.84 - driftX, 0.12 - uHeroProgress * 0.12 - driftY);

          vec2 dLeft = (uv - leftCenter) * vec2(aspect * 0.68, 1.12);
          vec2 dRight = (uv - rightCenter) * vec2(aspect * 0.68, 1.12);

          float leftField = exp(-dot(dLeft, dLeft) * 2.15);
          float rightField = exp(-dot(dRight, dRight) * 2.25);

          // Re-introduce soft bottom illumination subtly in the final CTA band
          float ctaReturn = smoothstep(0.74, 0.98, uPageProgress);
          vec2 ctaLeft = (uv - vec2(0.22, 0.08)) * vec2(aspect * 0.62, 1.05);
          vec2 ctaRight = (uv - vec2(0.80, 0.14)) * vec2(aspect * 0.62, 1.05);
          float ctaBlue = exp(-dot(ctaLeft, ctaLeft) * 2.4) * ctaReturn * 0.24;
          float ctaViolet = exp(-dot(ctaRight, ctaRight) * 2.4) * ctaReturn * 0.22;

          float heroAtten = 1.0 - smoothstep(0.15, 0.95, uHeroProgress) * 0.55;
          float reveal = smoothstep(0.0, 1.0, uIntro);

          vec3 col = mix(deepBlack, baseCol, reveal);
          col += blueGlow * (leftField * 0.50 * heroAtten + ctaBlue) * reveal;
          col += violetGlow * (rightField * 0.46 * heroAtten + ctaViolet) * reveal;

          // Subtle tonal veil in Capabilities section to keep white text crisp
          col = mix(col, col + vec3(0.012, 0.014, 0.026), capZone * 0.45);

          // Very restrained film grain + dither
          float grain = (hash12(gl_FragCoord.xy + fract(uTime) * 19.3) - 0.5) * 0.0135;
          col = clamp(col + grain, 0.0, 1.0);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const bgGeo = new THREE.PlaneGeometry(2, 2);
    const bgMesh = new THREE.Mesh(bgGeo, bgMaterial);
    bgScene.add(bgMesh);

    // -------------------------------------------------------------------------
    // 2. Meaningful 3D Flow Contours (Perspective space, scroll-controlled)
    //    6 calm, sweeping optical contour ribbons signifying connected momentum.
    // -------------------------------------------------------------------------
    const flowScene = new THREE.Scene();
    const flowCamera = new THREE.PerspectiveCamera(44, 1, 0.1, 60);
    flowCamera.position.set(0, 0.35, 9.0);

    const flowUniforms = {
      uTime: { value: 0 },
      uIntro: { value: reducedMotion ? 1 : 0 },
      uHeroProgress: { value: 0 },
      uPageProgress: { value: 0 },
    };

    const contourGeometries = [];
    const contourMaterials = [];
    const contourGroup = new THREE.Group();
    flowScene.add(contourGroup);

    const contourConfigs = [
      { y: -1.65, z: -0.6, amp: 0.44, freq: 0.42, phase: 0.0, color: 0x3f5ae0, opacity: 0.24 },
      { y: -1.32, z: -1.5, amp: 0.52, freq: 0.36, phase: 1.1, color: 0x5c4cd6, opacity: 0.20 },
      { y: -0.98, z: -2.4, amp: 0.46, freq: 0.48, phase: 2.3, color: 0x2f49b8, opacity: 0.18 },
      { y: -0.62, z: -3.5, amp: 0.38, freq: 0.32, phase: 3.4, color: 0x6c5ce0, opacity: 0.15 },
      { y: -0.24, z: -4.8, amp: 0.32, freq: 0.28, phase: 4.5, color: 0x435cd4, opacity: 0.13 },
      { y: 0.18, z: -6.2, amp: 0.26, freq: 0.24, phase: 5.6, color: 0x8984c7, opacity: 0.10 },
    ];

    contourConfigs.forEach((cfg, idx) => {
      const geo = new THREE.PlaneGeometry(24, 2.2, 128, 1);
      contourGeometries.push(geo);

      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: flowUniforms.uTime,
          uIntro: flowUniforms.uIntro,
          uHeroProgress: flowUniforms.uHeroProgress,
          uPageProgress: flowUniforms.uPageProgress,
          uAmp: { value: cfg.amp },
          uFreq: { value: cfg.freq },
          uPhase: { value: cfg.phase },
          uColor: { value: new THREE.Color(cfg.color) },
          uBaseOpacity: { value: cfg.opacity },
          uIndex: { value: idx },
        },
        vertexShader: /* glsl */ `
          uniform float uTime;
          uniform float uAmp;
          uniform float uFreq;
          uniform float uPhase;
          uniform float uHeroProgress;
          varying vec2 vUv;

          void main() {
            vUv = uv;
            vec3 pos = position;

            // Gentle, purposeful directional flow along X; calms smoothly as user enters Capabilities
            float flowSpeed = uTime * 0.26;
            float flatten = 1.0 - smoothstep(0.1, 0.95, uHeroProgress) * 0.42;
            float wave = sin(pos.x * uFreq + flowSpeed + uPhase) * uAmp * flatten;
            float harmonic = cos(pos.x * (uFreq * 0.55) - flowSpeed * 0.65 + uPhase) * (uAmp * 0.45) * flatten;

            pos.y += wave + harmonic;
            pos.z += sin(pos.x * 0.22 + uPhase) * 0.55;

            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uIntro;
          uniform float uHeroProgress;
          uniform float uPageProgress;
          uniform vec3 uColor;
          uniform float uBaseOpacity;
          varying vec2 vUv;

          void main() {
            // Soft luminous horizon spine centered vertically in the ribbon
            float spine = exp(-pow((vUv.y - 0.5) * 8.5, 2.0));
            float fineLine = exp(-pow((vUv.y - 0.5) * 42.0, 2.0)) * 0.65;

            // Soft horizontal vignette so contours emerge and dissolve naturally
            float edgeFade = smoothstep(0.0, 0.24, vUv.x) * (1.0 - smoothstep(0.76, 1.0, vUv.x));

            // Attenuate gently during middle capabilities list so typography stays effortless to read
            float readingCalm = 1.0 - smoothstep(0.18, 0.45, uPageProgress) * 0.52;
            float ctaReturn = smoothstep(0.76, 0.96, uPageProgress) * 0.14;
            float reveal = smoothstep(0.18, 1.0, uIntro);

            float alpha = (spine * 0.55 + fineLine) * edgeFade * uBaseOpacity * (readingCalm + ctaReturn) * reveal;
            gl_FragColor = vec4(uColor, alpha);
          }
        `,
      });
      contourMaterials.push(mat);

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(0, cfg.y, cfg.z);
      mesh.rotation.x = -0.58;
      contourGroup.add(mesh);
    });

    // -------------------------------------------------------------------------
    // 3. Render Loop, Camera Continuity, Resize & Visibility Lifecycle
    // -------------------------------------------------------------------------
    const clock = new THREE.Clock();
    let rafId = 0;
    let isDisposed = false;
    let isDocHidden = typeof document !== 'undefined' ? document.hidden : false;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const updateSize = () => {
      if (isDisposed) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      bgUniforms.uResolution.value.set(w, h);
      const aspect = w / Math.max(1, h);
      flowCamera.aspect = aspect;
      flowCamera.fov = aspect < 0.85 ? 54 : 44;
      flowCamera.updateProjectionMatrix();
    };

    const renderFrame = () => {
      if (isDisposed || isDocHidden) {
        rafId = 0;
        return;
      }

      const elapsed = clock.getElapsedTime();
      const s = stateRef.current;

      if (reducedMotion) {
        s.intro = 1;
        s.heroProgress = s.targetHeroProgress;
        s.pageProgress = s.targetPageProgress;
        smoothPointerX = 0;
        smoothPointerY = 0;
      } else {
        s.intro += (s.targetIntro - s.intro) * 0.045;
        s.heroProgress += (s.targetHeroProgress - s.heroProgress) * 0.11;
        s.pageProgress += (s.targetPageProgress - s.pageProgress) * 0.11;
        smoothPointerX += (s.pointerX - smoothPointerX) * 0.05;
        smoothPointerY += (s.pointerY - smoothPointerY) * 0.05;
      }

      // Update shared shader uniforms
      const effectiveTime = reducedMotion ? 0 : elapsed;
      bgUniforms.uTime.value = effectiveTime;
      bgUniforms.uIntro.value = s.intro;
      bgUniforms.uHeroProgress.value = s.heroProgress;
      bgUniforms.uPageProgress.value = s.pageProgress;
      bgUniforms.uPointer.value.set(smoothPointerX, smoothPointerY);

      flowUniforms.uTime.value = effectiveTime;
      flowUniforms.uIntro.value = s.intro;
      flowUniforms.uHeroProgress.value = s.heroProgress;
      flowUniforms.uPageProgress.value = s.pageProgress;

      // Controlled camera depth & perspective shift across Hero -> Capabilities
      const hp = s.heroProgress;
      const pp = s.pageProgress;
      const camX = smoothPointerX * (reducedMotion ? 0 : 0.22);
      const camY = THREE.MathUtils.lerp(0.32, -0.42, hp) + smoothPointerY * (reducedMotion ? 0 : 0.12);
      const camZ = THREE.MathUtils.lerp(9.0, 6.2, hp) - pp * 0.65;

      flowCamera.position.set(camX, camY, camZ);
      flowCamera.lookAt(0, THREE.MathUtils.lerp(-0.55, -1.05, hp), -2.5);

      contourGroup.position.y = THREE.MathUtils.lerp(0, -0.55, hp);

      // Two-pass composite without clearing color between background and additive contours
      renderer.autoClear = false;
      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.render(flowScene, flowCamera);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && !isDisposed && !isDocHidden) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onVisibilityChange = () => {
      isDocHidden = document.hidden;
      if (!isDocHidden) {
        if (reducedMotion) {
          renderFrame();
        } else {
          startLoop();
        }
      }
    };

    const onPointerMove = (e) => {
      if (reducedMotion) return;
      stateRef.current.pointerX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      stateRef.current.pointerY = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
    };

    const onContextLost = (e) => {
      e.preventDefault();
      setFallbackActive(true);
    };

    updateSize();
    renderFrame();
    if (!reducedMotion) {
      startLoop();
    }

    window.addEventListener('resize', updateSize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    canvas.addEventListener('webglcontextlost', onContextLost);

    return () => {
      isDisposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      bgGeo.dispose();
      bgMaterial.dispose();
      contourGeometries.forEach((g) => g.dispose());
      contourMaterials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div className="cap-atmosphere-backdrop" aria-hidden="true">
      {!fallbackActive ? (
        <canvas ref={canvasRef} className="cap-atmosphere-canvas" />
      ) : (
        <div className="cap-atmosphere-fallback" />
      )}
    </div>
  );
});

export default CapabilitiesAtmosphere;
