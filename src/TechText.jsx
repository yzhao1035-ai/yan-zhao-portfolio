import { useCallback, useEffect, useRef } from 'react';

export default function TechText({ text, specks = 15, dashLength = 4, dashGap = 2, strokeWidth = 1.5, sweep = true, clickKick = true }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ pointer: null, kickAt: 0, startAt: 0, render: null });
  const lines = Array.isArray(text) ? text : [text];

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    const styles = getComputedStyle(canvas);
    const fontSize = parseFloat(styles.fontSize) || 80;
    const lineHeight = fontSize * 1.08;
    context.font = `${styles.fontStyle} ${styles.fontWeight} ${fontSize}px ${styles.fontFamily}`;
    if ('letterSpacing' in context) context.letterSpacing = styles.letterSpacing;
    context.textBaseline = 'top';
    const widestLine = Math.max(...lines.map((line) => context.measureText(line).width));
    const canvasWidth = Math.ceil(widestLine + fontSize * .12);
    const canvasHeight = Math.ceil(lines.length * lineHeight);
    if (canvas.style.width !== `${canvasWidth}px`) canvas.style.width = `${canvasWidth}px`;
    if (canvas.style.height !== `${canvasHeight}px`) canvas.style.height = `${canvasHeight}px`;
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
    context.font = `${styles.fontStyle} ${styles.fontWeight} ${fontSize}px ${styles.fontFamily}`;
    if ('letterSpacing' in context) context.letterSpacing = styles.letterSpacing;
    context.textBaseline = 'top';
    context.clearRect(0, 0, rect.width, rect.height);
    context.lineWidth = strokeWidth;
    context.lineJoin = 'round';

    const now = performance.now();
    const elapsed = now - stateRef.current.startAt;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progress = sweep && !reduceMotion ? Math.max(0, Math.min(1, (elapsed - 1250) / 1900)) : 1;

    context.fillStyle = 'rgba(255,255,255,.17)';
    context.strokeStyle = 'rgba(234,244,255,.68)';
    context.setLineDash([dashLength, dashGap]);
    lines.forEach((line, index) => {
      const y = index * lineHeight;
      context.fillText(line, 0, y);
      context.strokeText(line, 0, y);
    });

    if (progress > 0) {
      context.save();
      context.beginPath();
      context.rect(0, 0, widestLine * progress, rect.height);
      context.clip();
      context.fillStyle = 'rgba(255,255,255,.94)';
      context.strokeStyle = 'rgba(255,255,255,.98)';
      lines.forEach((line, index) => {
        const y = index * lineHeight;
        context.fillText(line, 0, y);
        context.strokeText(line, 0, y);
      });
      context.restore();

      for (let index = 0; index < specks; index += 1) {
        const seed = index * 127.1 + 311.7;
        const x = ((Math.sin(seed) * 43758.5453) % 1 + 1) % 1 * widestLine * progress;
        const y = ((Math.sin(seed + 78.233) * 24634.6345) % 1 + 1) % 1 * rect.height;
        const alpha = Math.max(0, 1 - Math.abs(progress - .72) / .34);
        context.fillStyle = `rgba(210,238,255,${alpha * .8})`;
        context.fillRect(x, y, 1.5, 1.5);
      }
    }

    const { pointer, kickAt } = stateRef.current;
    if (pointer || (kickAt && now - kickAt < 650)) {
      const point = pointer || { x: 0, y: 0 };
      const kick = kickAt ? Math.max(0, 1 - (now - kickAt) / 650) : 0;
      const radius = 110 + kick * 130;
      const glow = context.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius);
      glow.addColorStop(0, `rgba(218,242,255,${.8 * Math.max(kick, pointer ? .48 : 0)})`);
      glow.addColorStop(1, 'rgba(218,242,255,0)');
      context.save();
      context.globalCompositeOperation = 'screen';
      context.fillStyle = glow;
      context.fillRect(0, 0, rect.width, rect.height);
      context.restore();
    }

    if (elapsed < 3150 || stateRef.current.pointer || (kickAt && now - kickAt < 650)) {
      stateRef.current.frame = requestAnimationFrame(draw);
    } else {
      stateRef.current.frame = 0;
    }
  }, [dashGap, dashLength, lines, specks, strokeWidth, sweep]);

  useEffect(() => {
    stateRef.current.startAt = performance.now();
    stateRef.current.render = draw;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    window.addEventListener('resize', draw);
    stateRef.current.frame = requestAnimationFrame(draw);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', draw);
      cancelAnimationFrame(stateRef.current.frame);
    };
  }, [draw]);

  const updatePointer = (event) => {
    const bounds = canvasRef.current.getBoundingClientRect();
    stateRef.current.pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    if (!stateRef.current.frame) stateRef.current.frame = requestAnimationFrame(draw);
  };

  const clearPointer = () => {
    stateRef.current.pointer = null;
    if (!stateRef.current.frame) stateRef.current.frame = requestAnimationFrame(draw);
  };

  const kick = () => {
    stateRef.current.kickAt = performance.now();
    if (!stateRef.current.frame) stateRef.current.frame = requestAnimationFrame(draw);
  };

  return (
    <span className="tech-text" aria-label={lines.join(' ')} onPointerMove={updatePointer} onPointerLeave={clearPointer} onClick={clickKick ? kick : undefined}>
      <canvas ref={canvasRef} className="tech-text-canvas" aria-hidden="true" />
    </span>
  );
}
