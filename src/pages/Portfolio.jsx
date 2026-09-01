import { useState } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import GsapReveal from '../components/GsapReveal';

const projects = [
  { id: 1, img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800" },
  { id: 2, img: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?q=80&w=800" },
  { id: 3, img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800" }
];

export default function Portfolio() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <PageTransition>
      <style>{`
        .portfolio-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
        @media (max-width: 1000px) { .portfolio-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 650px) { .portfolio-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px 100px', color: '#fff', flex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h1 style={{ fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 800, marginBottom: '20px', letterSpacing: '-0.02em' }}>Галерея коду</h1>
          <p style={{ color: '#a1a1aa', fontSize: '20px', maxWidth: '600px', margin: '0 auto' }}>Тут скоро з'являться мої найкращі роботи.</p>
        </motion.div>

        {/* 3 колонки + ефект розмиття сусідів */}
        <div className="portfolio-grid">
          {projects.map((project) => {
            const isHovered = hoveredIdx === project.id;
            const isAnyHovered = hoveredIdx !== null;

            return (
              <GsapReveal key={project.id} direction="up" delay={project.id * 0.1}>
                <motion.div 
                  onMouseEnter={() => setHoveredIdx(project.id)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  animate={{
                    opacity: isAnyHovered ? (isHovered ? 1 : 0.3) : 1,
                    filter: isAnyHovered ? (isHovered ? 'blur(0px)' : 'blur(5px)') : 'blur(0px)',
                    scale: isHovered ? 1.02 : 1
                  }}
                  transition={{ duration: 0.4 }}
                  style={{ borderRadius: '24px', overflow: 'hidden', height: '400px', position: 'relative', border: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}
                >
                  <motion.div 
                    animate={{ scale: isHovered ? 1.1 : 1 }}
                    transition={{ duration: 0.6 }}
                    style={{ width: '100%', height: '100%', backgroundImage: `url(${project.img})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'grayscale(80%) blur(8px)', opacity: 0.5 }} 
                  />
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(0,0,0,0.7)', padding: '20px 40px', borderRadius: '20px', backdropFilter: 'blur(10px)', border: '1px solid rgba(130,140,250,0.3)', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: isHovered ? '0 0 40px rgba(99,102,241,0.5)' : '0 10px 30px rgba(0,0,0,0.5)', transition: '0.4s' }}>
                    <span style={{ fontSize: '32px', marginBottom: '10px' }}>🔒</span>
                    <span style={{ fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', color: '#818cf8' }}>Coming Soon</span>
                  </div>
                </motion.div>
              </GsapReveal>
            );
          })}
        </div>
      </div>
    </PageTransition>
  );
}