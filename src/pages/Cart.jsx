import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import PageTransition from '../components/PageTransition';

export default function Cart() {
  const { cart, removeFromCart } = useShop();
  const [isCheckout, setIsCheckout] = useState(false); // Стан для показу форми

  // Підрахунок загальної суми
  const total = cart.reduce((sum, item) => sum + parseInt(item.price.replace('$', '')), 0);

  return (
    <PageTransition>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px 100px', color: '#fff' }}>
        <h1 style={{ fontSize: '36px', marginBottom: '30px' }}>
          {isCheckout ? 'Оформлення замовлення' : 'Ваш кошик'}
        </h1>

        {cart.length === 0 ? (
          <p style={{ color: '#a1a1aa', fontSize: '18px' }}>Кошик порожній.</p>
        ) : (
          <AnimatePresence mode="wait">
            {!isCheckout ? (
              /* СПИСОК ТОВАРІВ */
              <motion.div 
                key="cart-list"
                initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
              >
                {cart.map((item, index) => (
                  <motion.div 
                    key={item.id} 
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
                    className="glass" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px' }}
                  >
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                      <img src={item.image} alt={item.title} style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
                      <div>
                        <h3 style={{ margin: '0 0 5px 0' }}>{item.title}</h3>
                        <div style={{ color: '#818cf8', fontWeight: 600 }}>{item.price}</div>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>
                      Видалити
                    </button>
                  </motion.div>
                ))}

                <div className="glass" style={{ padding: '30px', marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 700 }}>Всього: ${total}</div>
                  <motion.button 
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    onClick={() => setIsCheckout(true)}
                    style={{ background: '#6366f1', color: '#fff', border: 'none', padding: '16px 30px', fontSize: '18px', borderRadius: '12px', cursor: 'pointer', fontWeight: 700 }}
                  >
                    Перейти до оплати
                  </motion.button>
                </div>
              </motion.div>

            ) : (
              /* ФОРМА ОФОРМЛЕННЯ (ЧЕКАУТ) */
              <motion.form 
                key="checkout-form"
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}
                className="glass"
                style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}
                onSubmit={(e) => { e.preventDefault(); alert('Оплата успішна! Файли відправлено на пошту.'); }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#a1a1aa' }}>Ваше ім'я</label>
                  <input required type="text" placeholder="Денис" style={{ padding: '15px', borderRadius: '10px', border: '1px solid #333', background: 'rgba(0,0,0,0.5)', color: '#fff', fontSize: '16px' }} />
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#a1a1aa' }}>Електронна пошта (сюди прийдуть файли)</label>
                  <input required type="email" placeholder="example@gmail.com" style={{ padding: '15px', borderRadius: '10px', border: '1px solid #333', background: 'rgba(0,0,0,0.5)', color: '#fff', fontSize: '16px' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#a1a1aa' }}>Дані картки</label>
                  <input required type="text" placeholder="0000 0000 0000 0000" maxLength="19" style={{ padding: '15px', borderRadius: '10px', border: '1px solid #333', background: 'rgba(0,0,0,0.5)', color: '#fff', fontSize: '16px' }} />
                </div>

                <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                  <button type="button" onClick={() => setIsCheckout(false)} style={{ flex: 1, background: 'transparent', color: '#fff', border: '1px solid #333', padding: '16px', borderRadius: '12px', cursor: 'pointer', fontSize: '18px' }}>
                    Назад
                  </button>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" style={{ flex: 2, background: '#10b981', color: '#fff', border: 'none', padding: '16px', borderRadius: '12px', cursor: 'pointer', fontSize: '18px', fontWeight: 700 }}>
                    Оплатити ${total}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        )}
      </div>
    </PageTransition>
  );
}