import { useRef, useState, useEffect } from 'react';
import { motion, useInView, animate, useMotionValue, useTransform } from 'framer-motion';

export default function AppleSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  const numValue = useMotionValue(2);
  const colorValue = useTransform(numValue, [2, 12], ["#ef4444", "#10b981"]);
  const scaleValue = useTransform(numValue, [2, 11, 12], [1, 1.2, 1.6]);
  const glowValue = useTransform(numValue, [2, 12], [
    "0px 10px 40px rgba(239, 68, 68, 0.4)", 
    "0px 10px 150px rgba(16, 185, 129, 1)"
  ]);

  const [displayNum, setDisplayNum] = useState(2);
  const [phase, setPhase] = useState("before"); 

  useEffect(() => {
    if (isInView) {
      setPhase("changing");
      const controls = animate(numValue, 12, {
        duration: 3.5, 
        ease: "easeInOut",
        onUpdate: (latest) => {
          const rounded = Math.round(latest);
          setDisplayNum(rounded);
          if (rounded === 12) {
            setPhase("after");
          }
        }
      });
      return () => controls.stop();
    }
  }, [isInView, numValue]);

  return (
    <div ref={containerRef} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#050505', position: 'relative', overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      
      <motion.div 
        animate={{ opacity: phase === 'after' ? 1 : 0.3 }}
        transition={{ duration: 1 }}
        style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '80vw', height: '80vw', background: phase === 'after' ? 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 60%)' : 'radial-gradient(circle, rgba(239, 68, 68, 0.05) 0%, transparent 60%)', filter: 'blur(80px)', zIndex: 0 }} 
      />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px', zIndex: 0, opacity: 0.5, pointerEvents: 'none', maskImage: 'radial-gradient(circle, black 30%, transparent 100%)', WebkitMaskImage: 'radial-gradient(circle, black 30%, transparent 100%)' }} />

      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', marginBottom: '20px', height: '60px' }}>
        <motion.div initial={false} animate={{ opacity: phase === 'after' ? 0 : 1, y: phase === 'after' ? -20 : 0 }} style={{ position: 'absolute', width: '100%', left: 0 }}>
          <p style={{ margin: 0, color: '#ef4444', fontSize: 'clamp(20px, 4vw, 32px)', fontWeight: 600 }}>Оцінка до замовлення роботи</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: phase === 'after' ? 1 : 0, y: phase === 'after' ? 0 : 20 }} style={{ position: 'absolute', width: '100%', left: 0 }}>
          <p style={{ margin: 0, color: '#10b981', fontSize: 'clamp(24px, 5vw, 42px)', fontWeight: 800 }}>Оцінка на захисті</p>
        </motion.div>
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '20px', zIndex: 2, position: 'relative' }}>
        {phase === "after" && (
          <motion.div initial={{ opacity: 0, scale: 0, y: 50 }} animate={{ opacity: 1, scale: 1, y: 0 }} style={{ position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '40px', fontSize: '50px', width: '100%', justifyContent: 'center' }}>
            <motion.span animate={{ y: [0, -15, 0] }} transition={{ duration: 2, repeat: Infinity }}>💯</motion.span>
            <motion.span animate={{ y: [0, -25, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>🔥</motion.span>
          </motion.div>
        )}

        <motion.span 
          animate={phase === 'after' ? { scale: [1.5, 1.6, 1.5] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ color: colorValue, scale: scaleValue, textShadow: glowValue, fontSize: 'clamp(100px, 15vw, 220px)', fontWeight: 900, lineHeight: 1, display: 'inline-block' }}
        >
          {displayNum}
        </motion.span>
        <span style={{ color: '#fff', fontSize: 'clamp(40px, 6vw, 70px)', fontWeight: 800, opacity: 0.8 }}>/ 12</span>
      </div>

      {phase === "after" && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ marginTop: '60px', zIndex: 2 }}>
          <p style={{ color: '#fff', fontSize: '24px', fontWeight: 700, background: 'rgba(16, 185, 129, 0.2)', padding: '15px 30px', borderRadius: '20px', border: '1px solid rgba(16, 185, 129, 0.5)', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
            Сесію закрито! 😎
          </p>
        </motion.div>
      )}
    </div>
  );
}