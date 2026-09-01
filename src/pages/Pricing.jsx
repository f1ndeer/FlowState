import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import GsapReveal from '../components/GsapReveal';
import { Link } from 'react-router-dom';

const plans = [
  {
    title: "Лабораторна",
    price: "від 300 ₴",
    desc: "Базовий рівень складності для поточних пар.",
    features: ["Чистий синтаксис", "Коментарі до складних блоків", "До 2-х днів роботи", "Безкоштовні дрібні правки"],
    highlight: false
  },
  {
    title: "Індивідуальна / Проєкт",
    price: "від 800 ₴",
    desc: "Повноцінний застосунок чи складна архітектура.",
    features: ["Фуллстек (БД + бекенд + фронт)", "Налаштування оточення", "Допомога із запуском", "Повне пояснення коду"],
    highlight: true
  },
  {
    title: "Курсова робота",
    price: "від 1500 ₴",
    desc: "Комплексна розробка під ключ для комісії.",
    features: ["Складна бізнес-логіка", "Унікальність для антиплагіату", "Опціонально: звіт у Word", "Пріоритетна підтримка"],
    highlight: false
  }
];

export default function Pricing() {
  return (
    <PageTransition>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px 100px', color: '#fff' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h1 style={{ fontSize: '64px', fontWeight: 800, marginBottom: '20px' }}>Прозорий прайс</h1>
          <p style={{ color: '#a1a1aa', fontSize: '20px', maxWidth: '600px', margin: '0 auto' }}>Платиш за спокійну сесію, заощаджені нерви та код, який не соромно показати.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', alignItems: 'center' }}>
          {plans.map((plan, idx) => (
            <GsapReveal key={idx} direction="up" delay={idx * 0.1}>
              <motion.div 
                whileHover={{ y: -10 }}
                className="glass"
                style={{ 
                  padding: '40px', 
                  borderRadius: '24px', 
                  border: plan.highlight ? '1px solid #6366f1' : '1px solid rgba(255,255,255,0.1)',
                  position: 'relative',
                  background: plan.highlight ? 'linear-gradient(180deg, rgba(99,102,241,0.1) 0%, rgba(0,0,0,0) 100%)' : ''
                }}
              >
                {plan.highlight && (
                  <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', background: '#6366f1', color: '#fff', padding: '6px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Популярне
                  </div>
                )}
                <h3 style={{ fontSize: '24px', margin: '0 0 15px 0' }}>{plan.title}</h3>
                <div style={{ fontSize: '42px', fontWeight: 800, marginBottom: '15px' }}>{plan.price}</div>
                <p style={{ color: '#a1a1aa', marginBottom: '30px', lineHeight: 1.6 }}>{plan.desc}</p>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', marginBottom: '40px' }}>
                  {plan.features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', color: '#d4d4d8' }}>
                      <span style={{ color: '#10b981' }}>✓</span> {f}
                    </div>
                  ))}
                </div>
                <Link to="/order" style={{ display: 'block', textAlign: 'center', background: plan.highlight ? '#6366f1' : 'rgba(255,255,255,0.05)', color: '#fff', padding: '16px', borderRadius: '12px', textDecoration: 'none', fontWeight: 700, transition: '0.3s' }}>
                  Замовити
                </Link>
              </motion.div>
            </GsapReveal>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}