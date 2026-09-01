import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Header() {
  const location = useLocation();
  const navLinks = [
    { path: '/', label: 'Головна' },
    { path: '/portfolio', label: 'Роботи' },
    { path: '/pricing', label: 'Прайс' },
    { path: '/guarantees', label: 'Гарантії' }
  ];

  return (
    <header className="glass" style={{ position: 'fixed', top: '15px', left: '50%', transform: 'translateX(-50%)', width: '95%', maxWidth: '1200px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', zIndex: 9999, boxSizing: 'border-box' }}>
      <div style={{ fontWeight: '800', fontSize: '24px', letterSpacing: '-0.5px' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>FlowState.</Link>
      </div>
      <nav style={{ display: 'flex', gap: '30px', fontWeight: 600, alignItems: 'center' }}>
        {navLinks.map((link) => (
          <Link 
            key={link.path} 
            to={link.path} 
            style={{ 
              color: location.pathname === link.path ? '#fff' : '#a1a1aa', 
              textDecoration: 'none', 
              transition: 'color 0.2s',
              position: 'relative'
            }}
          >
            {link.label}
            {location.pathname === link.path && (
              <motion.div layoutId="underline" style={{ position: 'absolute', bottom: '-5px', left: 0, right: 0, height: '2px', background: '#6366f1', borderRadius: '2px' }} />
            )}
          </Link>
        ))}
        {/* Кнопка тепер 100% клікабельна */}
        <Link to="/order" style={{ textDecoration: 'none', marginLeft: '10px' }}>
          <motion.div whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(99,102,241,0.5)' }} whileTap={{ scale: 0.95 }} style={{ background: '#6366f1', color: '#fff', padding: '10px 24px', borderRadius: '12px', fontWeight: 700 }}>
            Замовити
          </motion.div>
        </Link>
      </nav>
    </header>
  );
}