import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#050505', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '60px 20px 40px', marginTop: 'auto', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '40px' }}>
        
        <div style={{ flex: '1 1 300px' }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '28px', fontWeight: 800, letterSpacing: '-1px', display: 'block', marginBottom: '20px' }}>
            FlowState.
          </Link>
          <p style={{ color: '#71717a', lineHeight: 1.6, maxWidth: '300px', fontSize: '15px' }}>
            Преміальна розробка студентських проєктів для П-314. Зберігаємо твій час та нерви перед сесією.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '60px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <strong style={{ color: '#fff', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Навігація</strong>
            <Link to="/portfolio" style={{ color: '#a1a1aa', textDecoration: 'none', transition: 'color 0.2s', fontSize: '15px' }}>Роботи</Link>
            <Link to="/pricing" style={{ color: '#a1a1aa', textDecoration: 'none', transition: 'color 0.2s', fontSize: '15px' }}>Прайс</Link>
            <Link to="/guarantees" style={{ color: '#a1a1aa', textDecoration: 'none', transition: 'color 0.2s', fontSize: '15px' }}>Гарантії</Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <strong style={{ color: '#fff', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Контакти</strong>
            <a href="https://t.me/твоя_телега" target="_blank" rel="noreferrer" style={{ color: '#6366f1', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>✈️</span> Telegram
            </a>
            <Link to="/order">
              <motion.button whileHover={{ scale: 1.05 }} style={{ background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: '12px', cursor: 'pointer', marginTop: '10px', fontWeight: 600 }}>
                Замовити лабу
              </motion.button>
            </Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '40px auto 0', paddingTop: '30px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#52525b', fontSize: '14px', flexWrap: 'wrap', gap: '20px' }}>
        <span>© 2026 FlowState. Всі права захищено.</span>
        <div style={{ display: 'flex', gap: '20px' }}>
          <span>React</span>
          <span>•</span>
          <span>Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}