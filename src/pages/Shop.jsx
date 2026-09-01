import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import PageTransition from '../components/PageTransition';

const categories = ['Усі', 'Пресет-паки', 'Шаблони', 'UI/UX'];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('Усі');

  const filteredProducts = activeCategory === 'Усі' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <PageTransition>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px 100px', color: '#fff' }}>
        
        {/* Заголовок */}
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} 
            style={{ fontSize: '48px', fontWeight: 800, marginBottom: '20px' }}
          >
            Преміум Каталог
          </motion.h1>
          <p style={{ color: '#a1a1aa', fontSize: '18px' }}>Знайдіть ідеальний інструмент для вашого наступного проекту.</p>
        </div>

        {/* Фільтри */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '60px', flexWrap: 'wrap' }}
        >
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                background: activeCategory === category ? '#6366f1' : 'rgba(255,255,255,0.05)',
                color: activeCategory === category ? '#fff' : '#a1a1aa',
                border: `1px solid ${activeCategory === category ? '#6366f1' : 'rgba(255,255,255,0.1)'}`,
                padding: '12px 24px',
                borderRadius: '30px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 600,
                transition: 'all 0.3s ease'
              }}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Сітка товарів */}
        <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
          <AnimatePresence>
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div style={{ textAlign: 'center', color: '#a1a1aa', marginTop: '50px', fontSize: '20px' }}>
            Товарів у цій категорії поки немає.
          </div>
        )}
      </div>
    </PageTransition>
  );
}