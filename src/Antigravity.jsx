import { useEffect, useRef } from 'react';
import './Antigravity.css';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const rand = (seed) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

export default function Antigravity({
  colors = ['#3b82f6', '#2722c8', '#50d6e4'],
  count = 1500,
  magnetRadius = 9,
  ringRadius = 7,
  particleSize = 0.9,
  autoAnimate = true,
  colorMode = 'conic',
  colorSpeed = 0.05,
  particleShape = 'capsule',
  particleVariance = 1,
  fieldStrength = 10,
  waveAmplitude = 1,
  spread = 0.1,
  waveCount = 3,
  waveSpeed = 0.4,
  brightness = 1.25,
  rotationSpeed = 0,
  pulseSpeed = 3,
  depthFactor = 1,
  ambient = 0.25,
  lerpSpeed = 0.05,
  interactive = true,
  clickBurst = true,
  intro = true,
  lightMode = false,
  className = '',
  ...rest
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: true });
    if (!container || !canvas || !ctx) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0, active: false };
    const bursts = [];
    let particles = [];
    let width = 1;
    let height = 1;
    let dpr = 1;
    let frameId = 0;
    let startedAt = 0;
    let lastTime = 0;
    let lastFrameTime = 0;
    let visible = true;

    const makeParticles = () => {
      const adaptiveCount = width < 760 ? Math.min(count, 650) : Math.min(count, 1500);
      const total = clamp(Math.round(adaptiveCount), 0, 3000);
      particles = Array.from({ length: total }, (_, index) => {
        const x = rand(index + 1) * width;
        const ribbon = Math.floor(rand(index + 71) * Math.max(1, waveCount));
        const y = rand(index + 509) * height;
        return {
          x,
          baseX: x,
          y,
          baseY: y,
          phase: rand(index + 131) * Math.PI * 2,
          orbitAngle: rand(index + 613) * Math.PI * 2,
          orbitScale: 0.9 + rand(index + 719) * 0.2,
          ribbon,
          depth: 0.32 + rand(index + 211) * 0.68,
          size: particleSize * (0.45 + rand(index + 307) * Math.max(0.1, particleVariance)),
          angle: (rand(index + 401) - 0.5) * 0.45,
          vx: 0,
          vy: 0
        };
      });
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeParticles();
      draw(performance.now());
    };

    const colorAt = (particle, time) => {
      if (!colors.length) return '#50d6e4';
      const angle = colorMode === 'conic'
        ? Math.atan2(particle.y - height * 0.62, particle.x - width * 0.5) / (Math.PI * 2) + 0.5
        : particle.baseX / Math.max(width, 1);
      const value = ((angle + time * colorSpeed * 0.02 + particle.ribbon / Math.max(waveCount, 1)) % 1 + 1) % 1;
      const index = Math.floor(value * colors.length) % colors.length;
      return colors[index];
    };

    const draw = (now) => {
      if (!ctx) return;
      const elapsed = reduceMotion ? 0 : (now - startedAt) / 1000;
      const time = autoAnimate ? elapsed : 0;
      const introProgress = !intro || reduceMotion ? 1 : clamp(elapsed / 1.1, 0, 1);
      const amp = Math.min(width, height) * 0.025 * waveAmplitude;
      const lineGap = height * (0.025 + Math.max(0, spread) * 0.01 + ringRadius * 0.0003);
      const magnet = Math.min(width, height) * Math.max(magnetRadius * 0.01, width < 760 ? 0.24 : 0.45);
      const orbitRadius = Math.min(width, height) * clamp(ringRadius * 0.01, 0.035, 0.12);
      const field = clamp(fieldStrength * 0.09, 0, 0.95);

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = lightMode ? 'multiply' : 'screen';

      particles.forEach((particle, index) => {
        const u = particle.baseX / Math.max(width, 1);
        const wave = Math.sin(u * Math.PI * 2 * (0.35 + waveCount * 0.16) - time * waveSpeed + particle.phase * 0.08);
        const secondary = Math.sin(u * Math.PI * 2 * 0.8 + time * waveSpeed * 0.7 + particle.phase);
        const ribbonOffset = (particle.ribbon - (waveCount - 1) / 2) * lineGap;
        let targetX = particle.baseX;
        let targetY = particle.baseY + ribbonOffset + wave * amp * particle.depth + secondary * amp * 0.24;
        let ringTargetX = targetX;
        let ringTargetY = targetY;
        let attraction = 0;

        if (interactive && pointer.active) {
          const dx = pointer.x - targetX;
          const dy = pointer.y - targetY;
          const distance = Math.hypot(dx, dy);
          if (distance < magnet) {
            const proximity = 1 - distance / magnet;
            attraction = (0.82 + 0.18 * proximity) * field;
            const angle = particle.orbitAngle;
            const radius = orbitRadius * particle.orbitScale;
            ringTargetX = pointer.x + Math.cos(angle) * radius;
            ringTargetY = pointer.y + Math.sin(angle) * radius;
            targetX += (ringTargetX - targetX) * attraction;
            targetY += (ringTargetY - targetY) * attraction;
          }
        }

        const ease = 1 - Math.pow(1 - clamp(lerpSpeed * 2, 0.02, 0.3), 1 + (1 - particle.depth) * 3);
        particle.x += (targetX - particle.x) * ease + particle.vx;
        particle.y += (targetY - (particle.y || targetY)) * ease + particle.vy;
        particle.vx *= 0.92;
        particle.vy *= 0.92;

        const pulse = 0.74 + 0.26 * Math.sin(time * pulseSpeed + particle.phase);
        const focusDistance = pointer.active
          ? Math.abs(Math.hypot(pointer.x - particle.x, pointer.y - particle.y) - orbitRadius)
          : Infinity;
        const focus = pointer.active ? Math.exp(-Math.pow(focusDistance / Math.max(orbitRadius * 0.3, 8), 2) * 1.5) : 0;
        const size = Math.max(0.4, particle.size * (0.55 + particle.depth * 0.75) * pulse * (1 + focus * 2.2));
        const alpha = (0.01 + ambient * 0.08 + particle.depth * 0.045 + focus * attraction * 1.35) * clamp(brightness, 0, 2) * introProgress;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = focus > 0.15 && attraction > 0.15 ? '#c7f7ff' : colorAt(particle, time);

        if (clickBurst && bursts.length) {
          bursts.forEach((burst) => {
            const dx = particle.x - burst.x;
            const dy = particle.y - burst.y;
            const distance = Math.hypot(dx, dy) || 1;
            if (distance < burst.radius && burst.life > 0) {
              const force = (1 - distance / burst.radius) * burst.power;
              particle.vx += (dx / distance) * force;
              particle.vy += (dy / distance) * force;
            }
          });
        }

        if (particleShape === 'capsule') {
          const length = size * (2.5 + particle.depth * 2.5);
          ctx.fillRect(particle.x - length / 2, particle.y - size / 2, length, size);
        } else {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.restore();
      if (autoAnimate && !reduceMotion) {
        const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
        bursts.forEach((burst) => {
          burst.radius += dt * 340;
          burst.life -= dt;
          burst.power *= 0.98;
        });
        for (let i = bursts.length - 1; i >= 0; i--) if (bursts[i].life <= 0) bursts.splice(i, 1);
      }
      lastTime = now;
    };

    const tick = (now) => {
      frameId = 0;
      if (!visible || document.hidden) return;
      if (now - lastFrameTime >= 1000 / 24) {
        draw(now);
        lastFrameTime = now;
      }
      if (autoAnimate && !reduceMotion) frameId = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frameId && visible && !document.hidden && autoAnimate && !reduceMotion) frameId = requestAnimationFrame(tick);
      else if (!autoAnimate || reduceMotion) draw(performance.now());
    };
    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
      wake();
    };
    const onPointerLeave = () => { pointer.active = false; wake(); };
    const onClick = (event) => {
      if (!clickBurst) return;
      const rect = container.getBoundingClientRect();
      bursts.push({ x: event.clientX - rect.left, y: event.clientY - rect.top, radius: 24, power: 2.4, life: 0.8 });
      wake();
    };
    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else cancelAnimationFrame(frameId);
    });

    resizeObserver.observe(container);
    intersectionObserver.observe(container);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('click', onClick);
    document.addEventListener('visibilitychange', wake);
    startedAt = performance.now();
    resize();
    wake();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('click', onClick);
      document.removeEventListener('visibilitychange', wake);
    };
  }, [ambient, autoAnimate, brightness, clickBurst, colorMode, colorSpeed, colors, count, depthFactor, fieldStrength, intro, interactive, lightMode, lerpSpeed, magnetRadius, particleShape, particleSize, particleVariance, pulseSpeed, ringRadius, rotationSpeed, waveAmplitude, waveCount, waveSpeed, spread]);

  return <div ref={containerRef} className={`antigravity-container${className ? ` ${className}` : ''}`} {...rest}><canvas ref={canvasRef} className="antigravity-canvas" aria-hidden="true" /></div>;
}
