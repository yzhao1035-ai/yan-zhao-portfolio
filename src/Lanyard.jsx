import { useEffect } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';

export default function Lanyard({ frontImage, alt = '', strapColor = '#151816' }) {
  const rotation = useMotionValue(-8);

  useEffect(() => {
    const intro = animate(rotation, [-8, 4, -2, 0], {
      duration: 1.8,
      times: [0, 0.5, 0.78, 1],
      ease: [0.22, 1, 0.36, 1],
    });
    return () => intro.stop();
  }, [rotation]);

  const release = () => animate(rotation, 0, { type: 'spring', stiffness: 90, damping: 9 });

  return (
    <div className="lanyard-stage">
      <motion.div
        className="lanyard-pendulum"
        drag="x"
        dragConstraints={{ left: -68, right: 68 }}
        dragElastic={0.45}
        dragSnapToOrigin
        onDrag={(_, info) => rotation.set(Math.max(-24, Math.min(24, info.offset.x * 0.22)))}
        onDragEnd={release}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 14 }}
        style={{ rotate: rotation }}
        whileHover={{ scale: 1.025 }}
        whileTap={{ cursor: 'grabbing' }}
        role="img"
        aria-label={alt}
      >
        <span className="lanyard-band" style={{ '--lanyard-strap-color': strapColor }} />
        <span className="lanyard-ring" />
        <span className="lanyard-card">
          <img src={frontImage} alt="" draggable="false" />
        </span>
      </motion.div>
    </div>
  );
}
