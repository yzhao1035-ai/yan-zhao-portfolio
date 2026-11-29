import { useEffect, useRef, useState } from 'react';

export default function SplitText({ text, duration = 1.25, stagger = 0.05, trigger = 'view', hoverEffect = 'lift', threshold = 0.1, rootMargin = '-100px' }) {
  const lines = Array.isArray(text) ? text : [text];
  const ref = useRef(null);
  const [active, setActive] = useState(trigger === 'mount');
  const fullText = lines.join(' ');

  useEffect(() => {
    if (trigger !== 'view' || !ref.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(true);
        observer.disconnect();
      }
    }, { threshold, rootMargin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [rootMargin, threshold, trigger]);

  let index = 0;
  return (
    <span ref={ref} className={`split-text${active ? ' is-active' : ''}`} aria-label={fullText}>
      <span className="split-text-content" aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <span className="split-text-line" key={`${lineIndex}-${line}`}>
            {[...line].map((character) => {
              const charIndex = index++;
              return <span className={`split-char${hoverEffect === 'lift' ? ' has-lift' : ''}`} key={`${charIndex}-${character}`} style={{ '--split-index': charIndex, '--split-duration': `${duration}s`, '--split-stagger': `${stagger}s` }}>{character === ' ' ? '\u00a0' : character}</span>;
            })}
          </span>
        ))}
      </span>
    </span>
  );
}
