import { motion } from 'framer-motion';

export default function AnimatedText({ text, style }) {
  const words = text.split(" ");
  
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', ...style }}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20, rotateX: 90 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: index * 0.08, type: "spring", stiffness: 120 }}
          style={{ display: 'inline-block', transformOrigin: "bottom" }}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}