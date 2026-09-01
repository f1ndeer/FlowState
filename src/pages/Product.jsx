import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';

export default function Product() {
  const { id } = useParams();
  const { addToCart, cart } = useShop();
  const product = products.find(p => p.id === parseInt(id));
  
  if (!product) return <div style={{ textAlign: 'center', padding: '100px', color: '#fff' }}>Товар не знайдено</div>;
  
  const inCart = cart.some(item => item.id === product.id);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px 100px', color: '#e4e4e7' }}
    >
      <Link to="/shop" style={{ color: '#a1a1aa', textDecoration: 'none', display: 'inline-block', marginBottom: '30px' }}>
        ← Назад до каталогу
      </Link>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '50px' }}>
        {/* Фотография вылетает снизу с размытием */}
        <motion.div 
          initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }} 
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} 
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }} 
          style={{ flex: '1 1 500px' }}
        >
          <img src={product.image} alt={product.title} style={{ width: '100%', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', objectFit: 'cover', aspectRatio: '4/3' }} />
        </motion.div>

        {/* Текстовый блок выезжает справа с задержкой */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.6, delay: 0.2, type: "spring", bounce: 0.2 }} 
          style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
        >
          <div style={{ color: '#818cf8', fontWeight: 600, marginBottom: '10px', textTransform: 'uppercase' }}>{product.category}</div>
          <h1 style={{ fontSize: '42px', margin: '0 0 20px 0', lineHeight: '1.2' }}>{product.title}</h1>
          <div style={{ fontSize: '32px', fontWeight: 700, color: '#fff', marginBottom: '30px' }}>{product.price}</div>
          <p style={{ color: '#a1a1aa', fontSize: '18px', lineHeight: '1.7', marginBottom: '40px' }}>{product.description}</p>
          
          <motion.button 
            whileHover={!inCart ? { scale: 1.03, boxShadow: '0 10px 30px rgba(99,102,241,0.4)' } : {}}
            whileTap={!inCart ? { scale: 0.97 } : {}}
            onClick={() => addToCart(product)}
            disabled={inCart}
            style={{
              background: inCart ? 'rgba(255,255,255,0.05)' : '#6366f1', color: inCart ? '#a1a1aa' : '#fff', border: inCart ? '1px solid rgba(255,255,255,0.1)' : 'none', padding: '20px',
              fontSize: '18px', borderRadius: '16px', cursor: inCart ? 'default' : 'pointer', fontWeight: 700, width: '100%', transition: 'background 0.3s'
            }}
          >
            {inCart ? 'У кошику' : 'Додати в кошик'}
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}