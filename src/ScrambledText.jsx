import { useCallback, useEffect, useRef } from 'react';

export default function ScrambledText({ text, radius = 100, strength = 1, trail = 0.6, duration = 1.2, speed = 0.5, scrambleChars = '.:', clickBurst = true, intro = true, introDuration = 2 }) {
  const canvasRef = useRef(null);
  const state = useRef({ startedAt: 0, points: [], frame: 0 });
  const lines = Array.isArray(text) ? text : [text];
  const glyphs = lines.flatMap((line, row) => [...line].map((character, column) => ({ character, row, column })));

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const styles = getComputedStyle(canvas);
    const fontSize = parseFloat(styles.fontSize) || 80;
    const lineHeight = parseFloat(styles.lineHeight) || fontSize * 1.08;
    const font = `${styles.fontStyle} ${styles.fontWeight} ${fontSize}px ${styles.fontFamily}`;
    const spacing = parseFloat(styles.letterSpacing) || 0;
    context.font = font;
    const lineWidths = lines.map((line) => [...line].reduce((width, char, index) => width + context.measureText(char).width + (index ? spacing : 0), 0));
    const width = Math.ceil(Math.max(...lineWidths) + 4);
    const height = Math.ceil(lines.length * lineHeight);
    if (canvas.style.width !== `${width}px`) canvas.style.width = `${width}px`;
    if (canvas.style.height !== `${height}px`) canvas.style.height = `${height}px`;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = window.devicePixelRatio || 1;
    const pixelWidth = Math.round(rect.width * dpr);
    const pixelHeight = Math.round(rect.height * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.font = font;
    context.textBaseline = 'top';
    context.clearRect(0, 0, rect.width, rect.height);
    context.font = font;
    context.textBaseline = 'top';

    const now = performance.now();
    const introStart = state.current.startedAt + 1250;
    const introSpan = introDuration * 1000;
    const trailMs = trail * 1000;
    const recentPoints = state.current.points.filter((point) => now - point.time < duration * 1000);
    state.current.points = recentPoints;
    let globalIndex = 0;

    lines.forEach((line, row) => {
      let x = 0;
      [...line].forEach((character, column) => {
        const charWidth = context.measureText(character).width;
        const centerX = x + charWidth / 2;
        const centerY = row * lineHeight + lineHeight / 2;
        let scramble = 0;

        if (intro) {
          const start = introStart + (globalIndex / Math.max(1, glyphs.length)) * introSpan;
          const age = now - start;
          if (age >= 0 && age < trailMs) scramble = Math.max(scramble, 1 - age / trailMs);
        }

        recentPoints.forEach((point) => {
          const age = now - point.time;
          const distance = Math.hypot(centerX - point.x, centerY - point.y);
          const activeRadius = point.burst ? radius * Math.min(1, age / Math.max(1, trailMs * .7)) : radius;
          if (distance < activeRadius && age < trailMs) {
            const proximity = 1 - distance / Math.max(1, activeRadius);
            const fade = 1 - age / trailMs;
            scramble = Math.max(scramble, Math.min(1, proximity * fade * strength));
          }
        });

        if (character.trim()) {
          if (scramble > .16 && scrambleChars.length) {
            const phase = Math.floor(now * speed * .025 + globalIndex * 1.37);
            const scrambled = scrambleChars[Math.abs(phase) % scrambleChars.length];
            context.fillStyle = `rgba(220,242,255,${.45 + scramble * .55})`;
            context.shadowColor = 'rgba(116,190,255,.8)';
            context.shadowBlur = scramble * 9;
            context.fillText(scrambled, x, row * lineHeight);
            context.shadowBlur = 0;
          } else {
            context.fillStyle = getComputedStyle(canvas).color;
            context.fillText(character, x, row * lineHeight);
          }
        }
        x += charWidth + spacing;
        globalIndex += 1;
      });
    });

    const introActive = intro && now < introStart + introSpan + trailMs;
    const pointerActive = recentPoints.length > 0;
    if (introActive || pointerActive) state.current.frame = requestAnimationFrame(draw);
    else state.current.frame = 0;
  }, [duration, glyphs.length, intro, introDuration, lines, radius, scrambleChars, speed, strength, trail]);

  useEffect(() => {
    state.current.startedAt = performance.now();
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const observer = new ResizeObserver(() => {
      if (!state.current.frame) state.current.frame = requestAnimationFrame(draw);
    });
    observer.observe(canvas);
    window.addEventListener('resize', draw);
    state.current.frame = requestAnimationFrame(draw);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', draw);
      cancelAnimationFrame(state.current.frame);
    };
  }, [draw]);

  const addPoint = (event, burst = false) => {
    const rect = canvasRef.current.getBoundingClientRect();
    state.current.points.push({ x: event.clientX - rect.left, y: event.clientY - rect.top, time: performance.now(), burst });
    if (state.current.points.length > 48) state.current.points.splice(0, state.current.points.length - 48);
    if (!state.current.frame) state.current.frame = requestAnimationFrame(draw);
  };

  return (
    <span className="scrambled-text" aria-label={lines.join(' ')} onPointerMove={(event) => addPoint(event)} onPointerLeave={() => { state.current.points = []; }} onClick={(event) => clickBurst && addPoint(event, true)}>
      <canvas ref={canvasRef} className="scrambled-text-canvas" aria-hidden="true" />
    </span>
  );
}
