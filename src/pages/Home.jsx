import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView, animate, useScroll, useSpring } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import GsapReveal from '../components/GsapReveal';
import Marquee from '../components/Marquee';
import AppleSection from '../components/AppleSection';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return <motion.div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #818cf8, #c084fc, #ec4899)', transformOrigin: '0%', scaleX, zIndex: 99999 }} />;
}

function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const updateMousePosition = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);
  return <motion.div animate={{ x: mousePosition.x - 20, y: mousePosition.y - 20 }} transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }} style={{ position: 'fixed', top: 0, left: 0, width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#fff', mixBlendMode: 'difference', pointerEvents: 'none', zIndex: 999999 }} />;
}

function TypewriterText({ text }) {
  return (
    <span style={{ display: 'inline-block' }}>
      {Array.from(text).map((letter, index) => (
        <motion.span key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, delay: index * 0.05 }}>
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </span>
  );
}

function FloatingParticles() {
  const icons = ['{ }', '< />', 'SQL', 'C++', 'JS', 'React', 'Node'];
  return (
    <div style={{ position: 'absolute', width: '100%', height: '100%', overflow: 'hidden', top: 0, left: 0, pointerEvents: 'none', zIndex: 0 }}>
      {icons.map((icon, i) => (
        <motion.div key={i} animate={{ y: [0, -40, 0], x: [0, Math.random() * 50 - 25, 0], rotate: [0, 15, -15, 0], opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 5 + Math.random() * 4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }} style={{ position: 'absolute', top: `${15 + i * 12}%`, left: `${10 + (i % 4) * 25}%`, color: '#6366f1', fontSize: 'clamp(20px, 4vw, 40px)', fontWeight: 900, filter: 'blur(1px)' }}>
          {icon}
        </motion.div>
      ))}
    </div>
  );
}

function MagneticButton({ children }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    setPosition({ x: (clientX - (left + width / 2)) * 0.3, y: (clientY - (top + height / 2)) * 0.3 });
  };
  return (
    <motion.div ref={ref} onMouseMove={handleMouse} onMouseLeave={() => setPosition({ x: 0, y: 0 })} animate={{ x: position.x, y: position.y }} transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }} style={{ display: "inline-block" }}>
      {children}
    </motion.div>
  );
}

function Counter({ from, to, suffix = "" }) {
  const nodeRef = useRef();
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });
  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, { duration: 2.5, ease: "easeOut", onUpdate(v) { if(nodeRef.current) nodeRef.current.textContent = Math.round(v) + suffix; } });
      return () => controls.stop();
    }
  }, [from, to, inView, suffix]);
  return <span ref={nodeRef}>{from}{suffix}</span>;
}

function TerminalSteps() {
  const codeLines = [
    { text: "> Ініціалізація алгоритму здачі лаби...", color: "#a1a1aa" },
    { text: "> З'єднання з сервером встановлено.", color: "#10b981" },
    { text: "const order = await sendTask({ method: 'Методичка' });", color: "#6366f1" },
    { text: "if (order.approved) {", color: "#ec4899" },
    { text: "   developCode(order.requirements); // Пишу з нуля", color: "#a1a1aa" },
    { text: "   createDatabase(order.sql);       // Налаштовую БД", color: "#a1a1aa" },
    { text: "   return 'Готовий архів .zip';", color: "#eab308" },
    { text: "}", color: "#ec4899" },
    { text: "> Сесію успішно збережено. Нерви = 100%.", color: "#38bdf8" }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ background: '#0d1117', borderRadius: '16px', border: '1px solid #30363d', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', maxWidth: '900px', margin: '0 auto', textAlign: 'left' }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: '12px 20px', background: '#161b22', borderBottom: '1px solid #30363d' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
        </div>
        <div style={{ flex: 1, textAlign: 'center', color: '#8b949e', fontSize: '13px', fontFamily: 'monospace' }}>як_це_працює.js</div>
      </div>
      <div style={{ padding: '30px', fontFamily: '"Fira Code", monospace', fontSize: '16px', lineHeight: 1.7, overflowX: 'auto' }}>
        {codeLines.map((line, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.2 }} viewport={{ once: true }}>
            <span style={{ color: line.color, whiteSpace: 'pre' }}>{line.text}</span>
          </motion.div>
        ))}
        <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 0.8 }} style={{ width: '10px', height: '20px', background: '#58a6ff', marginTop: '10px', display: 'inline-block' }} />
      </div>
    </motion.div>
  );
}

const featuresData = [
  { id: 1, title: "Індивідуальний підхід", desc: "Пишу з нуля під твоє ТЗ. Жодних проблем з антиплагіатом чи схожими роботами в групі.", icon: "💻" },
  { id: 2, title: "Код, який легко здати", desc: "Пишу зрозуміло і структуровано. За потреби додам коментарі, щоб ти зміг відповісти на питання.", icon: "📝" },
  { id: 3, title: "Фуллстек експертиза", desc: "Від алгоритмів на C++ до складних баз даних (PostgreSQL) та веб-застосунків.", icon: "⚡" },
  { id: 4, title: "Прямий зв'язок", desc: "Спілкуєшся напряму з розробником. Швидкі правки та консультації перед захистом.", icon: "💬" },
  { id: 5, title: "Безкоштовні правки", desc: "Викладач захотів змінити назви або додати перевірку? Зроблю без зайвих доплат.", icon: "🔧" },
  { id: 6, title: "Анонімність 100%", desc: "Ніхто в групі не дізнається, що ти замовив лабу у мене. Усі чати конфіденційні.", icon: "🥷" }
];

const testimonialsData = [
  { id: 1, name: "Саня", role: "П-314", text: "Робота з C++ здана на 5 з першого разу. Навіть пояснили, як працюють вказівники." },
  { id: 2, name: "Ірина", role: "П-312", text: "Замовляла курсову по базах даних. Схема, запити, бекенд на Node.js — все вчасно." },
  { id: 3, name: "Макс", role: "П-314", text: "Врятували перед самою сесією. Зробили фронтенд на React за два дні. Топ!" }
];

export default function Home() {
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [hoveredTestimonial, setHoveredTestimonial] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);

  const faqData = [
    { question: "Що робити, якщо викладач попросить правки?", answer: "Дрібні правки по методичці роблю безкоштовно. Якщо викладач придумав нові вимоги на ходу — домовимось." },
    { question: "Які предмети ти робиш?", answer: "Програмування (C, C++, JS, TS), Веб-розробка (React, Node.js), Бази даних (SQLite, PostgreSQL), ООП." },
    { question: "Які терміни виконання?", answer: "Залежить від складності. Зазвичай від 1 до 5 днів. Дедлайни 'на завтра' обговорюються індивідуально." }
  ];

  return (
    <PageTransition>
      <ScrollProgress />
      <CustomCursor />
      
      <style>{`
        .grid-3-cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
        @media (max-width: 950px) { .grid-3-cols { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 650px) { .grid-3-cols { grid-template-columns: 1fr; } }
      `}</style>

      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 9998, opacity: 0.05, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

      <div style={{ position: 'relative', textAlign: 'center', margin: '80px 0 0px', padding: '0 20px', color: '#e4e4e7', overflow: 'hidden' }}>
        <FloatingParticles />
        <motion.div animate={{ scale: [1, 1.3, 1], rotate: [0, 90, 0], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%, -50%)', width: '70vw', height: '70vw', background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, rgba(0,0,0,0) 60%)', filter: 'blur(90px)', zIndex: -1 }} />

        <GsapReveal direction="up" delay={0.1}>
          
          <h1 style={{ fontSize: 'clamp(48px, 8vw, 85px)', margin: '0 0 30px 0', lineHeight: '1.1', fontWeight: 900, letterSpacing: '-0.04em', position: 'relative', zIndex: 2 }}>
            <TypewriterText text="Твій код " />
            <br/>
            <motion.span animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }} transition={{ duration: 5, ease: "linear", repeat: Infinity }} style={{ backgroundSize: '200% 200%', backgroundImage: 'linear-gradient(90deg, #818cf8, #c084fc, #ec4899, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block', filter: 'drop-shadow(0px 10px 30px rgba(99,102,241,0.3))' }}>
              <TypewriterText text="моїми руками" />
            </motion.span>
          </h1>
          
          <p style={{ color: '#a1a1aa', fontSize: 'clamp(18px, 2vw, 22px)', maxWidth: '700px', margin: '0 auto 50px', lineHeight: '1.6', position: 'relative', zIndex: 2 }}>
            Індивідуальна розробка лабораторних, курсових та проєктів. Ти скидаєш ТЗ — я пишу чистий код, який легко захистити на відмінно.
          </p>
          
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', paddingBottom: '100px', position: 'relative', zIndex: 50 }}>
            <MagneticButton>
              <Link to="/order" style={{ display: 'block', textDecoration: 'none' }}>
                <motion.button whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(99,102,241,0.6)' }} whileTap={{ scale: 0.95 }} style={{ background: '#6366f1', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '20px 50px', fontSize: '18px', borderRadius: '16px', cursor: 'pointer', fontWeight: 800, transition: 'background 0.3s' }}>
                  Замовити роботу →
                </motion.button>
              </Link>
            </MagneticButton>
          </div>
        </GsapReveal>
      </div>

      <AppleSection />

      <Marquee text="REACT • NODE.JS • C++ • POSTGRESQL • NEXT.JS • PRISMA" />
      <div style={{ marginTop: '-80px', opacity: 0.5, transform: 'scaleX(-1)' }}>
        <Marquee text="БЕЗ ПЛАГІАТУ • ЧИСТИЙ КОД • ВЧАСНО • 12 БАЛІВ" />
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', color: '#e4e4e7' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', marginBottom: '120px', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '50px 0', position: 'relative', zIndex: 10 }}>
          {[ { num: 45, suffix: "+", label: "Готових лаб" }, { num: 12, suffix: "", label: "Курсових робіт" }, { num: 100, suffix: "%", label: "Гарантія якості" }, { num: 24, suffix: "/7", label: "На зв'язку" } ].map((stat, idx) => (
            <GsapReveal key={idx} direction="up" delay={idx * 0.1}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '48px', fontWeight: 800, color: '#fff', marginBottom: '10px', textShadow: '0 0 20px rgba(255,255,255,0.3)' }}><Counter from={0} to={stat.num} suffix={stat.suffix} /></div>
                <div style={{ color: '#a1a1aa', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</div>
              </div>
            </GsapReveal>
          ))}
        </div>

        <GsapReveal direction="up">
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 48px)', fontWeight: 800, marginBottom: '60px', textAlign: 'center' }}>Чому варто брати тут?</h2>
        </GsapReveal>
        
        <div className="grid-3-cols" style={{ marginBottom: '150px' }}>
          {featuresData.map((feature) => {
            const isHovered = hoveredFeature === feature.id;
            const isAnyHovered = hoveredFeature !== null;
            return (
              <motion.div 
                key={feature.id}
                onMouseEnter={() => setHoveredFeature(feature.id)}
                onMouseLeave={() => setHoveredFeature(null)}
                animate={{ 
                  opacity: isAnyHovered ? (isHovered ? 1 : 0.4) : 1,
                  filter: isAnyHovered ? (isHovered ? 'blur(0px)' : 'blur(4px)') : 'blur(0px)',
                  scale: isHovered ? 1.03 : 1,
                  boxShadow: isHovered ? '0 20px 40px rgba(0,0,0,0.5)' : 'none'
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="glass"
                style={{ padding: '40px', borderRadius: '24px', border: isHovered ? '1px solid rgba(99,102,241,0.5)' : '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ position: 'absolute', pointerEvents: 'none', left: '50%', top: '50%', width: '150%', height: '150%', transform: 'translate(-50%, -50%)', background: isHovered ? 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 60%)' : 'none', transition: '0.4s' }} />
                <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '25px', fontSize: '28px', zIndex: 1 }}>{feature.icon}</div>
                <h3 style={{ fontSize: '24px', marginTop: 0, marginBottom: '15px', fontWeight: 700, zIndex: 1, color: '#fff' }}>{feature.title}</h3>
                <p style={{ color: '#a1a1aa', lineHeight: '1.7', fontSize: '16px', margin: 0, flex: 1, zIndex: 1 }}>{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <div style={{ marginBottom: '150px' }}>
          <GsapReveal direction="up">
            <h2 style={{ fontSize: 'clamp(36px, 5vw, 48px)', fontWeight: 800, marginBottom: '60px', textAlign: 'center' }}>Як працює магія</h2>
          </GsapReveal>
          <TerminalSteps />
        </div>

        <GsapReveal direction="up">
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 48px)', fontWeight: 800, marginBottom: '60px', textAlign: 'center' }}>Що кажуть клієнти</h2>
        </GsapReveal>

        <div className="grid-3-cols" style={{ marginBottom: '150px' }}>
          {testimonialsData.map((review) => {
             const isHovered = hoveredTestimonial === review.id;
             const isAnyHovered = hoveredTestimonial !== null;
             return (
              <motion.div 
                key={review.id}
                onMouseEnter={() => setHoveredTestimonial(review.id)}
                onMouseLeave={() => setHoveredTestimonial(null)}
                animate={{ 
                  opacity: isAnyHovered ? (isHovered ? 1 : 0.4) : 1,
                  filter: isAnyHovered ? (isHovered ? 'blur(0px)' : 'blur(4px)') : 'blur(0px)',
                  scale: isHovered ? 1.03 : 1
                }}
                className="glass"
                style={{ padding: '40px', borderRadius: '24px', border: isHovered ? '1px solid rgba(234, 179, 8, 0.4)' : '1px solid rgba(255,255,255,0.05)', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div style={{ position: 'absolute', pointerEvents: 'none', left: '50%', top: '50%', width: '150%', height: '150%', transform: 'translate(-50%, -50%)', background: isHovered ? 'radial-gradient(circle, rgba(234, 179, 8, 0.1) 0%, transparent 60%)' : 'none', transition: '0.4s' }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ color: '#eab308', fontSize: '20px', marginBottom: '20px', textShadow: isHovered ? '0 0 10px rgba(234,179,8,0.5)' : 'none' }}>★★★★★</div>
                  <p style={{ color: '#d4d4d8', fontStyle: 'italic', lineHeight: '1.7', marginBottom: '30px', fontSize: '16px' }}>"{review.text}"</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', position: 'relative', zIndex: 1 }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#27272a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', border: '1px solid rgba(255,255,255,0.1)' }}>👤</div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '16px', color: '#fff' }}>{review.name}</div>
                    <div style={{ color: '#a1a1aa', fontSize: '14px' }}>{review.role}</div>
                  </div>
                </div>
              </motion.div>
             )
          })}
        </div>

        <GsapReveal direction="up">
          <div style={{ maxWidth: '800px', margin: '0 auto 100px' }}>
            <h2 style={{ fontSize: '42px', textAlign: 'center', marginBottom: '60px', fontWeight: 800 }}>FAQ</h2>
            <div>
              {faqData.map((faq, idx) => (
                <div key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: '15px' }}>
                  <button onClick={() => setActiveFaq(activeFaq === idx ? null : idx)} style={{ width: '100%', background: 'none', border: 'none', color: '#fff', fontSize: '20px', fontWeight: 600, textAlign: 'left', padding: '25px 0', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {faq.question}
                    <motion.span animate={{ rotate: activeFaq === idx ? 45 : 0 }} transition={{ duration: 0.3 }} style={{ color: '#6366f1', fontSize: '24px' }}>+</motion.span>
                  </button>
                  <AnimatePresence>
                    {activeFaq === idx && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                        <p style={{ color: '#a1a1aa', lineHeight: '1.8', paddingBottom: '25px', margin: 0, fontSize: '16px' }}>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </GsapReveal>

      </div>
    </PageTransition>
  );
}