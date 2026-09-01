import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product, index = 0 }) {
  const { favorites, toggleFavorite } = useShop();
  const isFav = favorites.some(item => item.id === product.id);

  return (
    <motion.div
      layout // Дозволяє карткам плавно переміщатися при фільтрації
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -10, boxShadow: "0px 20px 40px rgba(99,102,241,0.2)" }}
      className="glass"
      style={{ padding: '16px', position: 'relative', display: 'flex', flexDirection: 'column', borderRadius: '24px', overflow: 'hidden' }}
    >
      <button 
        onClick={(e) => { e.preventDefault(); toggleFavorite(product); }}
        style={{ position: 'absolute', top: '25px', right: '25px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', zIndex: 10, fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)' }}
      >
        <motion.span whileTap={{ scale: 1.5 }}>{isFav ? '❤️' : '🤍'}</motion.span>
      </button>

      <Link to={`/product/${product.id}`} style={{ display: 'block', flex: 1, textDecoration: 'none' }}>
        <div style={{ overflow: 'hidden', borderRadius: '16px', marginBottom: '20px' }}>
          <motion.div 
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{ height: '220px', backgroundImage: `url(${product.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} 
          />
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ margin: 0, fontSize: '12px', color: '#818cf8', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>{product.category}</p>
            <h3 style={{ margin: '6px 0 0 0', fontSize: '20px', fontWeight: 600, color: '#fff' }}>{product.title}</h3>
          </div>
          <div style={{ background: 'rgba(99,102,241,0.1)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.3)', padding: '8px 14px', borderRadius: '12px', fontWeight: 700, fontSize: '16px' }}>
            {product.price}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}