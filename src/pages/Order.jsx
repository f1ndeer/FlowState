import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { Link } from 'react-router-dom';

const steps = [
  { id: 1, name: "Контакти" },
  { id: 2, name: "Деталі ТЗ" },
  { id: 3, name: "Матеріали" }
];

export default function Order() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [loadingText, setLoadingText] = useState("Шифрую дані...");

  // Стан для зберігання введених даних
  const [formData, setFormData] = useState({
    name: '',
    telegram: '',
    subject: '',
    deadline: '',
    description: '',
    link: '',
    file: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  // Фейкова анімація відправки (термінал)
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => setLoadingText("Відправляю ТЗ на сервер..."), 800);
    setTimeout(() => setLoadingText("Аналізую складність..."), 1600);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2500);
  };

  // Варіанти анімацій для перемикання кроків
  const formVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.3 } }
  };

  return (
    <PageTransition>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px 100px', color: '#fff', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        {/* Заголовок */}
        {!isSuccess && !isSubmitting && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h1 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, marginBottom: '15px' }}>Оформлення замовлення</h1>
            <p style={{ color: '#a1a1aa', fontSize: '18px' }}>Заповни бриф, щоб я міг точно оцінити терміни та вартість.</p>
          </motion.div>
        )}

        {/* Смужка прогресу */}
        {!isSuccess && !isSubmitting && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '15px', left: 0, width: '100%', height: '2px', background: 'rgba(255,255,255,0.1)', zIndex: 0 }} />
            <motion.div 
              initial={false}
              animate={{ width: currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%' }}
              style={{ position: 'absolute', top: '15px', left: 0, height: '2px', background: '#6366f1', zIndex: 1, transition: '0.4s ease' }} 
            />
            
            {steps.map(step => (
              <div key={step.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2, gap: '10px' }}>
                <div style={{ 
                  width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '14px',
                  background: currentStep >= step.id ? '#6366f1' : '#18181b',
                  color: currentStep >= step.id ? '#fff' : '#71717a',
                  border: `2px solid ${currentStep >= step.id ? '#6366f1' : '#3f3f46'}`,
                  transition: 'all 0.3s'
                }}>
                  {currentStep > step.id ? '✓' : step.id}
                </div>
                <span style={{ color: currentStep >= step.id ? '#fff' : '#71717a', fontSize: '14px', fontWeight: 600, transition: '0.3s' }}>
                  {step.name}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Форма та Екрани */}
        <div style={{ position: 'relative' }}>
          <AnimatePresence mode="wait">
            
            {/* КРОК 1: Контакти */}
            {currentStep === 1 && !isSubmitting && !isSuccess && (
              <motion.div key="step1" variants={formVariants} initial="hidden" animate="visible" exit="exit" className="glass" style={{ padding: '40px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h2 style={{ fontSize: '24px', marginBottom: '25px', fontWeight: 700 }}>Крок 1. Хто ти?</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#a1a1aa', fontSize: '14px', fontWeight: 600 }}>Ім'я або нікнейм</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Як до тебе звертатись?" style={{ width: '100%', padding: '16px', borderRadius: '12px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '16px', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#a1a1aa', fontSize: '14px', fontWeight: 600 }}>Telegram (для зв'язку)</label>
                    <input type="text" name="telegram" value={formData.telegram} onChange={handleChange} placeholder="@username" style={{ width: '100%', padding: '16px', borderRadius: '12px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '16px', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                </div>
              </motion.div>
            )}

            {/* КРОК 2: Деталі ТЗ */}
            {currentStep === 2 && !isSubmitting && !isSuccess && (
              <motion.div key="step2" variants={formVariants} initial="hidden" animate="visible" exit="exit" className="glass" style={{ padding: '40px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h2 style={{ fontSize: '24px', marginBottom: '25px', fontWeight: 700 }}>Крок 2. Про що робота?</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#a1a1aa', fontSize: '14px', fontWeight: 600 }}>Предмет / Тема</label>
                    <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Напр: Бази даних (PostgreSQL), Курсова" style={{ width: '100%', padding: '16px', borderRadius: '12px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '16px', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#a1a1aa', fontSize: '14px', fontWeight: 600 }}>Дедлайн (до коли треба здати?)</label>
                    <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} style={{ width: '100%', padding: '16px', borderRadius: '12px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '16px', outline: 'none', boxSizing: 'border-box', colorScheme: 'dark' }} />
                  </div>
                </div>
              </motion.div>
            )}

            {/* КРОК 3: Матеріали та Текст */}
            {currentStep === 3 && !isSubmitting && !isSuccess && (
              <motion.div key="step3" variants={formVariants} initial="hidden" animate="visible" exit="exit" className="glass" style={{ padding: '40px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h2 style={{ fontSize: '24px', marginBottom: '25px', fontWeight: 700 }}>Крок 3. Умова та Файли</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#a1a1aa', fontSize: '14px', fontWeight: 600 }}>Опиши завдання своїми словами</label>
                    <textarea name="description" value={formData.description} onChange={handleChange} rows="4" placeholder="Потрібно написати API, підключити базу і зробити реєстрацію..." style={{ width: '100%', padding: '16px', borderRadius: '12px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '16px', outline: 'none', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' }} />
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#a1a1aa', fontSize: '14px', fontWeight: 600 }}>Посилання на методичку (Google Drive, Notion тощо)</label>
                    <input type="url" name="link" value={formData.link} onChange={handleChange} placeholder="https://..." style={{ width: '100%', padding: '16px', borderRadius: '12px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '16px', outline: 'none', boxSizing: 'border-box' }} />
                  </div>

                  {/* Зона Drag & Drop файлів */}
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#a1a1aa', fontSize: '14px', fontWeight: 600 }}>Або прикріпи файл методички</label>
                    <div style={{ position: 'relative', border: '2px dashed rgba(99,102,241,0.5)', borderRadius: '16px', padding: '40px 20px', textAlign: 'center', background: 'rgba(99,102,241,0.05)', cursor: 'pointer', overflow: 'hidden' }}>
                      <input type="file" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }} />
                      <div style={{ fontSize: '32px', marginBottom: '10px' }}>📄</div>
                      <div style={{ color: '#818cf8', fontWeight: 600 }}>Натисни або перетягни файл сюди</div>
                      <div style={{ color: '#71717a', fontSize: '12px', marginTop: '5px' }}>PDF, DOCX, ZIP до 50MB</div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* ЕКРАН ЗАВАНТАЖЕННЯ (Термінал) */}
            {isSubmitting && (
              <motion.div key="loading" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ padding: '60px 40px', textAlign: 'center', background: '#0d1117', borderRadius: '24px', border: '1px solid #30363d', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} style={{ width: '50px', height: '50px', border: '4px solid rgba(99,102,241,0.2)', borderTop: '4px solid #6366f1', borderRadius: '50%', margin: '0 auto 30px' }} />
                <h3 style={{ fontFamily: '"Fira Code", monospace', color: '#58a6ff', fontSize: '20px' }}>{loadingText}</h3>
                <p style={{ color: '#8b949e', marginTop: '10px', fontSize: '14px' }}>Будь ласка, не закривай сторінку.</p>
              </motion.div>
            )}

            {/* ЕКРАН УСПІХУ */}
            {isSuccess && (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", bounce: 0.5 }} style={{ textAlign: 'center', padding: '60px 20px' }}>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }} style={{ fontSize: '80px', marginBottom: '20px', textShadow: '0 0 40px rgba(16, 185, 129, 0.5)' }}>
                  ✅
                </motion.div>
                <h2 style={{ fontSize: '42px', fontWeight: 800, marginBottom: '20px', color: '#fff' }}>ТЗ прийнято!</h2>
                <p style={{ color: '#a1a1aa', fontSize: '18px', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.6 }}>
                  Я отримав усі дані. Зараз ознайомлюсь із методичкою та відпишу тобі у Telegram (<strong>{formData.telegram || 'твою телегу'}</strong>) з оцінкою вартості та термінів.
                </p>
                <Link to="/">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ background: '#3f3f46', color: '#fff', border: 'none', padding: '16px 40px', fontSize: '18px', borderRadius: '14px', cursor: 'pointer', fontWeight: 700 }}>
                    Повернутися на головну
                  </motion.button>
                </Link>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Кнопки Навігації Форми */}
        {!isSubmitting && !isSuccess && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
            {currentStep > 1 ? (
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={prevStep} style={{ background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', padding: '16px 30px', borderRadius: '14px', cursor: 'pointer', fontWeight: 600, fontSize: '16px' }}>
                ← Назад
              </motion.button>
            ) : <div />} {/* Порожній div для flex-justification */}

            {currentStep < 3 ? (
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={nextStep} style={{ background: '#fff', color: '#000', border: 'none', padding: '16px 40px', borderRadius: '14px', cursor: 'pointer', fontWeight: 700, fontSize: '16px' }}>
                Далі →
              </motion.button>
            ) : (
              <motion.button whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(99,102,241,0.5)' }} whileTap={{ scale: 0.95 }} onClick={handleSubmit} style={{ background: '#6366f1', color: '#fff', border: 'none', padding: '16px 40px', borderRadius: '14px', cursor: 'pointer', fontWeight: 800, fontSize: '16px' }}>
                Відправити на оцінку 🚀
              </motion.button>
            )}
          </div>
        )}

      </div>
    </PageTransition>
  );
}