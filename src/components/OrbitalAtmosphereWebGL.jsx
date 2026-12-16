import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Real-time Three.js 3D Celestial Spheres & Delicate Orbital Trajectories
 *
 * Renders physically lit, iridescent pearl-ceramic 3D spheres, soft atmospheric
 * scattering halos, and tapered orbital arcs with subtle traveling signal pulses.
 */

const SPHERE_SPECS = [
  // Primary foreground-right hero sphere (mirrors Hutomate's luminous orbital anchor)
  { pos: [3.35, 1.08, 1.45], radius: 0.36, speed: 0.42, amp: 0.055, phase: 0.4, tint: '#F6F3FF' },
  // Mid-center sculptural pearl sphere
  { pos: [0.42, 0.56, 0.55], radius: 0.21, speed: 0.52, amp: 0.048, phase: 1.7, tint: '#EFEAFF' },
  // Leftward ascending horizon satellite (positioned cleanly above "INTELLIGENCE" headline)
  { pos: [-0.82, 0.48, 0.18], radius: 0.14, speed: 0.48, amp: 0.038, phase: 2.8, tint: '#E9E5FF' },
  // Upper-right high-altitude distant pearl
  { pos: [3.62, 2.24, -0.85], radius: 0.115, speed: 0.38, amp: 0.036, phase: 3.9, tint: '#DFE6FF' },
  // Mid-upper trajectory node
  { pos: [1.58, 1.36, -0.25], radius: 0.105, speed: 0.56, amp: 0.035, phase: 0.9, tint: '#EDF0FF' },
  // Lower-mid connector satellite above crater horizon
  { pos: [1.92, 0.32, -0.55], radius: 0.088, speed: 0.46, amp: 0.032, phase: 4.6, tint: '#E6E1FF' },
  // Distant horizon-skimming micro-node clear of left text
  { pos: [-0.14, 0.72, -0.95], radius: 0.075, speed: 0.41, amp: 0.026, phase: 5.4, tint: '#DCE3FF' },
];

const ORBIT_CURVE_SPECS = [
  {
    points: [
      [-1.85, 0.02, -0.1],
      [-0.2, 0.62, 0.28],
      [1.85, 1.06, 0.85],
      [4.9, 0.86, 1.2],
    ],
    opacity: 0.68,
    pulseSpeed: 0.068,
    pulseOffset: 0.12,
    hasPulse: true,
  },
  {
    points: [
      [-0.75, 0.28, -0.5],
      [0.92, 1.05, -0.12],
      [2.85, 1.88, -0.35],
      [5.1, 2.15, -0.9],
    ],
    opacity: 0.56,
    pulseSpeed: 0.052,
    pulseOffset: 0.58,
    hasPulse: true,
  },
  {
    points: [
      [0.24, 0.5, 0.35],
      [1.92, 0.5, -0.3],
      [3.55, 0.2, -0.45],
      [5.2, -0.26, -0.6],
    ],
    opacity: 0.44,
    pulseSpeed: 0.045,
    pulseOffset: 0.35,
    hasPulse: false,
  },
];

function createSoftHaloTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(218, 206, 255, 0.55)');
  grad.addColorStop(0.28, 'rgba(176, 165, 245, 0.24)');
  grad.addColorStop(0.62, 'rgba(155, 168, 244, 0.06)');
  grad.addColorStop(1, 'rgba(155, 168, 244, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function OrbitalAtmosphereWebGL({ scrollProgressRef }) {
  const containerRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.className = 'hero-orbital-webgl-canvas';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 0.25, 9.6);

    const ambientLight = new THREE.AmbientLight(0xdcd6f7, 1.35);
    scene.add(ambientLight);

    const skyKeyLight = new THREE.DirectionalLight(0xffffff, 2.35);
    skyKeyLight.position.set(-5.5, 6.2, 5.5);
    scene.add(skyKeyLight);

    const limbBounceLight = new THREE.DirectionalLight(0xa395f2, 1.75);
    limbBounceLight.position.set(4.5, -3.8, 2.4);
    scene.add(limbBounceLight);

    const coolRimLight = new THREE.DirectionalLight(0x88a8ff, 1.45);
    coolRimLight.position.set(6.0, 2.5, -4.5);
    scene.add(coolRimLight);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const disposables = [];
    const haloTexture = createSoftHaloTexture();
    if (haloTexture) disposables.push(haloTexture);

    const sphereGeo = new THREE.SphereGeometry(1, 56, 56);
    disposables.push(sphereGeo);

    const sphereEntries = SPHERE_SPECS.map((spec) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(spec.tint),
        emissive: new THREE.Color('#473B8C'),
        emissiveIntensity: 0.14,
        roughness: 0.24,
        metalness: 0.06,
        clearcoat: 0.72,
        clearcoatRoughness: 0.16,
        iridescence: 0.45,
        iridescenceIOR: 1.32,
        sheen: 0.55,
        sheenRoughness: 0.35,
        sheenColor: new THREE.Color('#B8A8FA'),
      });
      disposables.push(mat);

      const group = new THREE.Group();
      group.position.set(...spec.pos);

      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.scale.setScalar(spec.radius);
      group.add(mesh);

      if (haloTexture) {
        const haloMat = new THREE.SpriteMaterial({
          map: haloTexture,
          transparent: true,
          opacity: 0.68,
          depthWrite: false,
          blending: THREE.NormalBlending,
        });
        disposables.push(haloMat);
        const halo = new THREE.Sprite(haloMat);
        halo.scale.setScalar(spec.radius * 5.2);
        halo.position.z = -0.05;
        group.add(halo);
      }

      worldGroup.add(group);
      return { group, spec, basePos: new THREE.Vector3(...spec.pos) };
    });

    const pulseEntries = [];
    ORBIT_CURVE_SPECS.forEach((curveSpec) => {
      const curve = new THREE.CatmullRomCurve3(
        curveSpec.points.map((p) => new THREE.Vector3(...p)),
        false,
        'catmullrom',
        0.5
      );
      const segments = 140;
      const pts = curve.getPoints(segments);
      const positions = new Float32Array(pts.length * 3);
      const progresses = new Float32Array(pts.length);

      pts.forEach((p, idx) => {
        positions[idx * 3] = p.x;
        positions[idx * 3 + 1] = p.y;
        positions[idx * 3 + 2] = p.z;
        progresses[idx] = idx / segments;
      });

      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      lineGeo.setAttribute('aProgress', new THREE.BufferAttribute(progresses, 1));
      disposables.push(lineGeo);

      const lineMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uOpacity: { value: curveSpec.opacity },
          uColorEdge: { value: new THREE.Color('#6556C9') },
          uColorCore: { value: new THREE.Color('#FFFFFF') },
          uColorBlue: { value: new THREE.Color('#6E8BF2') },
        },
        vertexShader: /* glsl */ `
          attribute float aProgress;
          varying float vProgress;
          void main() {
            vProgress = aProgress;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uOpacity;
          uniform vec3 uColorEdge;
          uniform vec3 uColorCore;
          uniform vec3 uColorBlue;
          varying float vProgress;
          void main() {
            float edgeFade = smoothstep(0.0, 0.22, vProgress) * (1.0 - smoothstep(0.76, 1.0, vProgress));
            vec3 tint = mix(uColorEdge, uColorBlue, smoothstep(0.35, 0.9, vProgress));
            vec3 col = mix(tint, uColorCore, sin(vProgress * 3.14159265) * 0.72);
            gl_FragColor = vec4(col, edgeFade * uOpacity);
          }
        `,
      });
      disposables.push(lineMat);

      const line = new THREE.Line(lineGeo, lineMat);
      worldGroup.add(line);

      if (curveSpec.hasPulse && haloTexture) {
        const pulseMat = new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xffffff,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        disposables.push(pulseMat);
        const pulseSprite = new THREE.Sprite(pulseMat);
        pulseSprite.scale.setScalar(0.24);
        worldGroup.add(pulseSprite);

        const coreMat = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.92,
        });
        disposables.push(coreMat);
        const coreDot = new THREE.Mesh(sphereGeo, coreMat);
        coreDot.scale.setScalar(0.022);
        worldGroup.add(coreDot);

        pulseEntries.push({
          curve,
          pulseSprite,
          coreDot,
          pulseMat,
          coreMat,
          speed: curveSpec.pulseSpeed,
          offset: curveSpec.pulseOffset,
        });
      }
    });

    let isDisposed = false;
    let isDocHidden = typeof document !== 'undefined' ? document.hidden : false;
    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const updateSize = () => {
      if (isDisposed) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      const aspect = w / h;
      renderer.setSize(w, h, false);
      camera.aspect = aspect;

      if (aspect < 0.85) {
        camera.fov = 46;
        worldGroup.scale.setScalar(0.76);
        worldGroup.position.set(-0.25, 0.72, 0);
      } else if (aspect < 1.25) {
        camera.fov = 40;
        worldGroup.scale.setScalar(0.88);
        worldGroup.position.set(-0.15, 0.15, 0);
      } else {
        camera.fov = 36;
        worldGroup.scale.setScalar(1);
        worldGroup.position.set(0, 0, 0);
      }
      camera.updateProjectionMatrix();
    };

    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (isDisposed || isDocHidden) {
        rafId = 0;
        return;
      }

      const elapsed = reducedMotion ? 0 : clock.getElapsedTime();
      const scrollP = scrollProgressRef?.current || 0;

      if (!reducedMotion) {
        smoothPointerX += (pointerX - smoothPointerX) * 0.045;
        smoothPointerY += (pointerY - smoothPointerY) * 0.045;
      }

      sphereEntries.forEach(({ group, spec, basePos }) => {
        if (reducedMotion) {
          group.position.copy(basePos);
        } else {
          const t = elapsed * spec.speed + spec.phase;
          group.position.x = basePos.x + Math.sin(t * 0.72) * spec.amp * 0.85;
          group.position.y =
            basePos.y + Math.cos(t) * spec.amp + scrollP * (0.28 + basePos.z * 0.16);
          group.position.z = basePos.z + Math.sin(t * 0.5) * 0.04;
        }
      });

      pulseEntries.forEach((entry) => {
        if (reducedMotion) {
          entry.pulseSprite.visible = false;
          entry.coreDot.visible = false;
          return;
        }
        entry.pulseSprite.visible = true;
        entry.coreDot.visible = true;
        const t = (elapsed * entry.speed + entry.offset) % 1;
        const pos = entry.curve.getPointAt(t);
        entry.pulseSprite.position.copy(pos);
        entry.coreDot.position.copy(pos);
        const fade = Math.sin(t * Math.PI);
        entry.pulseMat.opacity = fade * 0.85;
        entry.coreMat.opacity = fade * 0.95;
      });

      const baseCamY = 0.25 - scrollP * 0.42;
      camera.position.x = smoothPointerX * 0.24;
      camera.position.y = baseCamY + smoothPointerY * 0.14;
      camera.lookAt(0.45, 0.22 - scrollP * 0.18, 0);

      renderer.render(scene, camera);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (e) => {
      if (reducedMotion) return;
      pointerX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointerY = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
    };

    const onVisibilityChange = () => {
      isDocHidden = document.hidden;
      if (!isDocHidden && !reducedMotion && !rafId) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onContextLost = (e) => {
      e.preventDefault();
      setFallback(true);
    };

    updateSize();
    renderFrame();
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    const ro = new ResizeObserver(updateSize);
    ro.observe(container);
    window.addEventListener('resize', updateSize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    canvas.addEventListener('webglcontextlost', onContextLost);

    return () => {
      isDisposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [scrollProgressRef]);

  if (fallback) {
    return (
      <svg
        className="hero-orbital-canvas hero-orbital-svg-fallback"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hero-fb-arc" x1="25%" y1="75%" x2="96%" y2="22%">
            <stop offset="0%" stopColor="#6556C9" stopOpacity="0" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#6E8BF2" stopOpacity="0.18" />
          </linearGradient>
          <radialGradient id="hero-fb-sphere" cx="34%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="58%" stopColor="#EAE4FA" />
            <stop offset="100%" stopColor="#9B90C9" />
          </radialGradient>
        </defs>
        <path d="M 410 568 Q 840 245 1455 312" stroke="url(#hero-fb-arc)" strokeWidth="1" />
        <path d="M 635 510 Q 980 185 1445 170" stroke="url(#hero-fb-arc)" strokeWidth="0.9" />
        <circle cx="1276" cy="252" r="18" fill="url(#hero-fb-sphere)" />
        <circle cx="842" cy="346" r="11" fill="url(#hero-fb-sphere)" />
        <circle cx="520" cy="492" r="7.5" fill="url(#hero-fb-sphere)" />
      </svg>
    );
  }

  return <div ref={containerRef} className="hero-orbital-canvas" aria-hidden="true" />;
}
