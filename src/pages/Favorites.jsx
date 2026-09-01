import { motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { delayChildren: 0.2, staggerChildren: 0.15 }
  }
};

export default function Favorites() {
  const { favorites } = useShop();

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
      style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px 80px', color: '#fff' }}
    >
      <motion.h1 
        initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
        style={{ fontSize: '36px', marginBottom: '40px' }}
      >
        Збережене
      </motion.h1>
      
      {favorites.length === 0 ? (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} style={{ color: '#a1a1aa', fontSize: '18px' }}>
          Ви ще не додали товари до улюблених.
        </motion.p>
      ) : (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}
        >
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}