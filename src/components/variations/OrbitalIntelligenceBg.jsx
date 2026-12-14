import React, { useEffect, useRef } from 'react';
import './OrbitalIntelligenceBg.css';

/**
 * 7 signature constellation nodes proportional to the Hutomate 7-dot 'h' geometry,
 * projected into an oblique 3D orbital plane above the planetary horizon.
 */
const CONSTELLATION_NODES = [
  // Stem (4 nodes ascending into high orbit)
  { u: 0.0, v: 0.0, z: 0.25, radius: 6.5, phase: 0.0 },
  { u: 0.0, v: 0.333, z: 0.55, radius: 8.5, phase: 1.1 },
  { u: 0.0, v: 0.667, z: 0.85, radius: 11.5, phase: 2.2 },
  { u: 0.0, v: 1.0, z: 0.45, radius: 7.5, phase: 3.1 },
  // Descending arch (3 nodes)
  { u: 0.304, v: 0.522, z: 1.0, radius: 15.0, phase: 0.7 },
  { u: 0.601, v: 0.667, z: 0.7, radius: 9.5, phase: 1.9 },
  { u: 0.697, v: 1.0, z: 0.32, radius: 6.2, phase: 2.8 },
];

const CONNECTIONS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [2, 4],
  [4, 5],
  [5, 6],
];

function drawSphere(ctx, x, y, r, depth) {
  // Soft lavender ambient halo
  const haloRadius = r * (2.6 + depth * 0.9);
  const halo = ctx.createRadialGradient(x, y, r * 0.2, x, y, haloRadius);
  halo.addColorStop(0, `rgba(182, 166, 234, ${(0.28 + depth * 0.24).toFixed(3)})`);
  halo.addColorStop(0.55, `rgba(199, 185, 238, ${(0.08 + depth * 0.1).toFixed(3)})`);
  halo.addColorStop(1, 'rgba(199, 185, 238, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, haloRadius, 0, Math.PI * 2);
  ctx.fill();

  // 3D-shaded white/silver/lavender sphere body
  const grad = ctx.createRadialGradient(
    x - r * 0.34,
    y - r * 0.36,
    r * 0.08,
    x + r * 0.14,
    y + r * 0.16,
    r * 1.15
  );
  grad.addColorStop(0, '#FFFFFF');
  grad.addColorStop(0.5, '#F0ECF9');
  grad.addColorStop(0.82, '#C8BEDE');
  grad.addColorStop(1, '#9E92BF');

  ctx.save();
  ctx.globalAlpha = 0.78 + depth * 0.22;
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  // Subtle upper-left specular rim
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = Math.max(0.6, r * 0.09);
  ctx.stroke();
  ctx.restore();
}

function pointOnEllipse(cx, cy, rx, ry, rot, t) {
  const lx = rx * Math.cos(t);
  const ly = ry * Math.sin(t);
  const cosR = Math.cos(rot);
  const sinR = Math.sin(rot);
  return {
    x: cx + lx * cosR - ly * sinR,
    y: cy + lx * sinR + ly * cosR,
  };
}

export default function OrbitalIntelligenceBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderFrame = (now) => {
      const elapsed = reducedMotion ? 0 : (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 768;
      const anchorX = isMobile ? width * 0.54 : width * 0.67;
      const anchorY = isMobile ? height * 0.25 : height * 0.34;
      const scale = isMobile ? Math.min(width, height) * 0.34 : Math.min(width, height) * 0.36;

      // 1. Wide inclined planetary orbital rings
      const rings = [
        {
          cx: anchorX + scale * 0.26,
          cy: anchorY + scale * 0.35,
          rx: scale * 1.65,
          ry: scale * 0.56,
          rot: -0.34,
          alpha: 0.38,
          pulseSpeed: 0.09,
        },
        {
          cx: anchorX + scale * 0.14,
          cy: anchorY + scale * 0.18,
          rx: scale * 1.28,
          ry: scale * 0.42,
          rot: 0.24,
          alpha: 0.28,
          pulseSpeed: -0.07,
        },
        {
          cx: anchorX + scale * 0.42,
          cy: anchorY + scale * 0.12,
          rx: scale * 0.92,
          ry: scale * 0.29,
          rot: -0.58,
          alpha: 0.24,
          pulseSpeed: 0.11,
        },
      ];

      rings.forEach((ring, idx) => {
        ctx.save();
        ctx.translate(ring.cx, ring.cy);
        ctx.rotate(ring.rot);

        const ringGrad = ctx.createLinearGradient(-ring.rx, 0, ring.rx, 0);
        ringGrad.addColorStop(0, `rgba(128, 114, 186, ${(ring.alpha * 0.45).toFixed(3)})`);
        ringGrad.addColorStop(0.45, `rgba(255, 255, 255, ${Math.min(0.95, ring.alpha + 0.5).toFixed(3)})`);
        ringGrad.addColorStop(0.8, `rgba(128, 114, 186, ${Math.min(0.62, ring.alpha + 0.16).toFixed(3)})`);
        ringGrad.addColorStop(1, 'rgba(128, 114, 186, 0.14)');

        ctx.strokeStyle = ringGrad;
        ctx.lineWidth = idx === 0 ? 1.25 : 0.95;
        ctx.beginPath();
        ctx.ellipse(0, 0, ring.rx, ring.ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Subtle traveling orbital satellite / light node on rings 0 & 1
        if (idx < 2) {
          const angle = idx * 2.1 + elapsed * ring.pulseSpeed;
          const pt = pointOnEllipse(ring.cx, ring.cy, ring.rx, ring.ry, ring.rot, angle);
          // Only render along upper orbital sky arc so lower terrain stays clean
          if (pt.y < height * 0.68) {
            drawSphere(ctx, pt.x, pt.y, idx === 0 ? 4.4 : 3.2, 0.45);
          }
        }
      });

      // 2. Project Hutomate-inspired 7-dot orbital constellation into tilted 3D space
      const projected = CONSTELLATION_NODES.map((node) => {
        const driftX = Math.sin(elapsed * 0.32 + node.phase) * 3.5;
        const driftY = Math.cos(elapsed * 0.26 + node.phase * 1.3) * 4.5;

        // Oblique isometric tilt echoing orbital curvature
        const sx = (node.u - 0.32) * scale * 1.18 + (node.v - 0.5) * scale * 0.34;
        const sy = (node.v - 0.5) * scale * 1.04 - (node.u - 0.32) * scale * 0.22;

        return {
          x: anchorX + sx + driftX,
          y: anchorY + sy + driftY,
          r: node.radius * (isMobile ? 0.72 : 1),
          z: node.z,
        };
      });

      // 3. Fine curved connecting trajectories between constellation nodes
      CONNECTIONS.forEach(([aIdx, bIdx], idx) => {
        const a = projected[aIdx];
        const b = projected[bIdx];
        const mx = (a.x + b.x) * 0.5 + (idx % 2 === 0 ? 16 : -14);
        const my = (a.y + b.y) * 0.5 - 18;

        const lineGrad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        lineGrad.addColorStop(0, 'rgba(126, 112, 186, 0.48)');
        lineGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.92)');
        lineGrad.addColorStop(1, 'rgba(126, 112, 186, 0.48)');

        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
        ctx.stroke();

        // Single slow traveling signal bead across two primary links
        if (!reducedMotion && (idx === 1 || idx === 3)) {
          const t = ((elapsed * 0.14 + idx * 0.37) % 1);
          const inv = 1 - t;
          const px = inv * inv * a.x + 2 * inv * t * mx + t * t * b.x;
          const py = inv * inv * a.y + 2 * inv * t * my + t * t * b.y;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 4. Sort and render spheres back-to-front for real depth layering
      [...projected]
        .sort((a, b) => a.z - b.z)
        .forEach((node) => {
          drawSphere(ctx, node.x, node.y, node.r, node.z);
        });

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handleMotionChange = () => {
      reducedMotion = motionQuery.matches;
      window.cancelAnimationFrame(rafId);
      startTime = performance.now();
      renderFrame(startTime);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    motionQuery.addEventListener('change', handleMotionChange);
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div className="v2-stage">
      {/* Lower, calmer planetary horizon stage opening generous orbital sky */}
      <div className="v2-planet-frame">
        <img
          src="/images/planetary-horizon.jpg"
          alt=""
          className="v2-planet-img"
          width={1024}
          height={576}
          loading="eager"
          decoding="sync"
        />
      </div>

      {/* Restrained white & lavender orbital field illumination with subtle shift */}
      <div className="v2-orbital-glow" />
      <div className="v2-horizon-rim-glow" />

      {/* Crisp multi-depth 3D orbital canvas */}
      <canvas ref={canvasRef} className="v2-orbital-canvas" />

      {/* Warm off-white left readability veil */}
      <div className="v2-readability-scrim" />
    </div>
  );
}
