import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('@festjoy:theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
    
    const savedCart = localStorage.getItem('@festjoy:cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('@festjoy:theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      let newCart;
      if (exists) {
        newCart = prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      } else {
        newCart = [...prev, { ...product, quantity: 1 }];
      }
      localStorage.setItem('@festjoy:cart', JSON.stringify(newCart));
      return newCart;
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => {
      const newCart = prev.filter(item => item.id !== id);
      localStorage.setItem('@festjoy:cart', JSON.stringify(newCart));
      return newCart;
    });
  };

  const updateQuantity = (id, quantity) => {
    setCart(prev => {
      const newCart = prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item);
      localStorage.setItem('@festjoy:cart', JSON.stringify(newCart));
      return newCart;
    });
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, cart, addToCart, removeFromCart, updateQuantity }}>
      {children}
    </AppContext.Provider>
  );
};
