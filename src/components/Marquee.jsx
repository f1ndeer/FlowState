import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Marquee({ text }) {
  const marqueeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        ease: "none",
        duration: 20,
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div style={{ width: '100vw', overflow: 'hidden', background: '#6366f1', padding: '20px 0', transform: 'rotate(-2deg)', margin: '100px -20px' }}>
      <div ref={marqueeRef} style={{ display: 'flex', whiteSpace: 'nowrap', width: 'fit-content' }}>
        <h2 style={{ fontSize: '40px', color: '#fff', margin: 0, textTransform: 'uppercase', paddingRight: '50px' }}>
          {text} • {text} • {text} • {text} • {text} • {text}
        </h2>
      </div>
    </div>
  );
}