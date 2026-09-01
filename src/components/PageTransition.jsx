import { motion } from 'framer-motion';

const pageVariants = {
  initial: { 
    opacity: 0, 
    rotateX: 20, 
    y: 50,
    z: -300,
    scale: 0.9,
    filter: 'blur(10px)' 
  },
  animate: { 
    opacity: 1, 
    rotateX: 0, 
    y: 0,
    z: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } // Apple-like easing
  },
  exit: { 
    opacity: 0, 
    rotateX: -20, 
    y: -50,
    z: -300,
    scale: 0.9,
    filter: 'blur(10px)',
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function PageTransition({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ 
        width: '100%', 
        height: '100%', 
        transformStyle: 'preserve-3d', 
        perspective: '1500px' 
      }}
    >
      {children}
    </motion.div>
  );
}