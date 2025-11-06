// src/context/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCart, addToCart, removeFromCart, updateCartQuantity } from '../api';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  // Load cart on app start
  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const cartData = await getCart();
      setCartItems(cartData);
      setCartCount(cartData.length);
    } catch (error) {
      console.error('Error loading cart:', error);
    }
  };

  const addItemToCart = async (productId, quantity = 1) => {
    try {
      const updatedCart = await addToCart(productId, quantity);
      setCartItems(updatedCart);
      setCartCount(updatedCart.length);
      return true;
    } catch (error) {
      console.error('Error adding to cart:', error);
      return false;
    }
  };

  const removeItemFromCart = async (productId) => {
    try {
      await removeFromCart(productId);
      const updatedCart = cartItems.filter(item => item.productId !== productId);
      setCartItems(updatedCart);
      setCartCount(updatedCart.length);
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const updateItemQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeItemFromCart(productId);
      return;
    }

    try {
      const updatedCart = await updateCartQuantity(productId, newQuantity);
      setCartItems(updatedCart);
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const clearCart = () => {
    setCartItems([]);
    setCartCount(0);
  };

  const value = {
    cartItems,
    cartCount,
    addItemToCart,
    removeItemFromCart,
    updateItemQuantity,
    clearCart,
    loadCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};