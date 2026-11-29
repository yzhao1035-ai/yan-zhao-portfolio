import { useEffect, useRef, useState } from 'react';

export default function FoldText({ text, trigger = 'mount', foldAngle = 92, duration = 0.65, stagger = 0.045, perspective = 700, creaseShading = 0.55, ease = 'power3.out' }) {
  const lines = Array.isArray(text) ? text : [text];
  const ref = useRef(null);
  const [active, setActive] = useState(trigger === 'mount');
  const easing = ease === 'power3.out' ? 'cubic-bezier(.16,1,.3,1)' : ease;

  useEffect(() => {
    if (trigger === 'mount' || !ref.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.18 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [trigger]);

  let charIndex = 0;
  return (
    <span className={`fold-text${active ? ' is-active' : ''}`} ref={ref} aria-label={lines.join(' ')} style={{ '--fold-perspective': `${perspective}px`, '--fold-angle': `${foldAngle}deg`, '--fold-duration': `${duration}s`, '--fold-stagger': `${stagger}s`, '--fold-ease': easing, '--crease-shading': creaseShading }}>
      <span className="fold-text-content" aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <span className="fold-text-line" key={`${lineIndex}-${line}`}>
            {[...line].map((character) => {
              const index = charIndex++;
              return <span className="fold-char" key={`${index}-${character}`} style={{ '--fold-index': index }}>{character === ' ' ? '\u00a0' : character}</span>;
            })}
          </span>
        ))}
      </span>
    </span>
  );
}
