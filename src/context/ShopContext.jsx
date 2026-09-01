import { createContext, useState, useContext } from 'react';

const ShopContext = createContext();
export const useShop = () => useContext(ShopContext);

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (product) => {
    setFavorites(prev => 
      prev.some(item => item.id === product.id) 
        ? prev.filter(item => item.id !== product.id)
        : [...prev, product]
    );
  };

  const addToCart = (product) => {
    if (!cart.some(item => item.id === product.id)) {
      setCart(prev => [...prev, product]);
    }
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <ShopContext.Provider value={{ cart, favorites, toggleFavorite, addToCart, removeFromCart }}>
      {children}
    </ShopContext.Provider>
  );
}