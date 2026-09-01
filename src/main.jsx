import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/index.css';
import { ShopProvider } from './context/ShopContext.jsx';
import SmoothScroll from './components/SmoothScroll.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SmoothScroll>
      <ShopProvider>
        <App />
      </ShopProvider>
    </SmoothScroll>
  </React.StrictMode>,
);