import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function SpotlightCard({ children }) {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass"
      style={{ position: 'relative', overflow: 'hidden', padding: '40px', height: '100%', boxSizing: 'border-box' }}
    >
      <div
        style={{
          position: 'absolute',
          pointerEvents: 'none',
          left: position.x,
          top: position.y,
          width: '400px',
          height: '400px',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 60%)',
          opacity,
          transition: 'opacity 0.3s ease'
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
        {children}
      </div>
    </motion.div>
  );
}