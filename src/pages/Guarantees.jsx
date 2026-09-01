import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';

const codeLines = [
  { text: "// Ініціалізація модуля захисту сесії", color: "#6b7280" },
  { text: "import { Security, Quality, Support } from '@flowstate/core';", color: "#ec4899" },
  { text: "", color: "" },
  { text: "export const guarantees = {", color: "#6366f1" },
  { text: "  plagiarism: false, // Пишу код з нуля під твоє ТЗ", color: "#a1a1aa" },
  { text: "  anonymity: true,   // Ніхто не дізнається про замовлення", color: "#a1a1aa" },
  { text: "  revisions: 'Free', // Безкоштовні правки по методичці", color: "#a1a1aa" },
  { text: "  support: 'Full',   // Поясню, як запустити і що відповідати", color: "#a1a1aa" },
  { text: "};", color: "#6366f1" },
  { text: "", color: "" },
  { text: "async function submitLab(task) {", color: "#10b981" },
  { text: "  const code = await FlowState.develop(task);", color: "#e4e4e7" },
  { text: "  return { status: '12 балів', stress: 0 };", color: "#eab308" },
  { text: "}", color: "#10b981" },
  { text: "", color: "" },
  { text: "console.log('Сесію успішно закрито! 😎');", color: "#38bdf8" }
];

const containerVariants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
};

const lineVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 }
};

export default function Guarantees() {
  return (
    <PageTransition>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px 100px', color: '#fff', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 800, marginBottom: '15px' }}>Залізні Гарантії</h1>
          <p style={{ color: '#a1a1aa', fontSize: '20px' }}>Прочитай мій вихідний код довіри.</p>
        </motion.div>

        {/* Вікно IDE (Термінал) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{ background: '#0d1117', borderRadius: '16px', border: '1px solid #30363d', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
        >
          {/* Header IDE */}
          <div style={{ display: 'flex', alignItems: 'center', padding: '12px 20px', background: '#161b22', borderBottom: '1px solid #30363d' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
            </div>
            <div style={{ flex: 1, textAlign: 'center', color: '#8b949e', fontSize: '13px', fontFamily: 'monospace' }}>guarantees.js</div>
          </div>

          {/* Тіло коду з анімацією друку */}
          <div style={{ padding: '30px', fontFamily: '"Fira Code", monospace', fontSize: '15px', lineHeight: 1.6, overflowX: 'auto' }}>
            <motion.div variants={containerVariants} initial="hidden" animate="visible">
              {codeLines.map((line, idx) => (
                <motion.div key={idx} variants={lineVariants} style={{ display: 'flex' }}>
                  <span style={{ color: '#484f58', width: '30px', userSelect: 'none' }}>{idx + 1}</span>
                  <span style={{ color: line.color, whiteSpace: 'pre' }}>{line.text}</span>
                </motion.div>
              ))}
            </motion.div>
            
            {/* Блимаючий курсор */}
            <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1 }} style={{ width: '10px', height: '20px', background: '#58a6ff', marginTop: '10px', marginLeft: '30px' }} />
          </div>
        </motion.div>

      </div>
    </PageTransition>
  );
}