import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Order from './pages/Order';
import Portfolio from './pages/Portfolio';
import Pricing from './pages/Pricing';
import Guarantees from './pages/Guarantees';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/guarantees" element={<Guarantees />} />
        <Route path="/order" element={<Order />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      {/* Глобальний контейнер на всю висоту */}
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#050505', position: 'relative', overflowX: 'hidden' }}>
        <Header />
        
        {/* Контент тягнеться і виштовхує футер вниз */}
        <main style={{ flex: '1 0 auto', display: 'flex', flexDirection: 'column', paddingTop: '120px', position: 'relative', zIndex: 1 }}> 
          <AnimatedRoutes />
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}