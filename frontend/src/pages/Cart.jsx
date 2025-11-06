// src/pages/Cart.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Trash2, Plus, Minus, Truck, Shield, Clock } from 'lucide-react';
import CartItem from '../components/CartItem';
import { getCart, removeFromCart, updateCartQuantity } from '../api';

export default function Cart({ setCartCount }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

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
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      await removeFromCart(productId);
      const updatedCart = cartItems.filter(item => item.productId !== productId);
      setCartItems(updatedCart);
      setCartCount(updatedCart.length);
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const handleUpdateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveItem(productId);
      return;
    }

    try {
      await updateCartQuantity(productId, newQuantity);
      const updatedCart = cartItems.map(item =>
        item.productId === productId ? { ...item, qty: newQuantity } : item
      );
      setCartItems(updatedCart);
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (loading) {
    return <CartLoading />;
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Continue Shopping</span>
            </Link>
          </div>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Your Cart
          </h1>
          
          <div className="w-20"></div> {/* Spacer for alignment */}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <motion.div
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="p-6 border-b border-slate-700/50">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">
                    Shopping Cart ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
                  </h2>
                  {cartItems.length > 0 && (
                    <button
                      onClick={() => {
                        // Clear cart logic would go here
                        setCartItems([]);
                        setCartCount(0);
                      }}
                      className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors duration-300"
                    >
                      Clear All
                    </button>
                  )}
                </div>
              </div>

              <AnimatePresence mode="popLayout">
                {cartItems.length === 0 ? (
                  <motion.div
                    key="empty-cart"
                    className="p-12 text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <div className="w-24 h-24 bg-slate-700/50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <ShoppingBag className="w-12 h-12 text-gray-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">Your cart is empty</h3>
                    <p className="text-gray-400 mb-8 max-w-sm mx-auto">
                      Discover our premium collection and find something you'll love
                    </p>
                    <Link
                      to="/"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      Start Shopping
                    </Link>
                  </motion.div>
                ) : (
                  <motion.div key="cart-items" layout>
                    {cartItems.map((item, index) => (
                      <motion.div
                        key={item.productId}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                      >
                        <CartItem
                          item={item}
                          onRemove={handleRemoveItem}
                          onUpdateQuantity={handleUpdateQuantity}
                        />
                        {index < cartItems.length - 1 && (
                          <div className="border-b border-slate-700/30" />
                        )}
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Trust Badges */}
            {cartItems.length > 0 && (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {[
                  { icon: Truck, text: 'Free shipping on orders over $100' },
                  { icon: Shield, text: '2-year warranty included' },
                  { icon: Clock, text: '24/7 customer support' }
                ].map((feature, index) => (
                  <div
                    key={feature.text}
                    className="flex items-center gap-3 p-4 bg-slate-800/30 rounded-xl border border-slate-700/30"
                  >
                    <feature.icon className="w-5 h-5 text-cyan-400" />
                    <span className="text-sm text-gray-300">{feature.text}</span>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          {cartItems.length > 0 && (
            <motion.div
              className="lg:col-span-1"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 sticky top-24">
                <h3 className="text-xl font-bold text-white mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-300">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? 'text-green-400' : ''}>
                      {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-gray-300">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  
                  <div className="border-t border-slate-700/50 pt-4">
                    <div className="flex justify-between text-lg font-bold text-white">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Free Shipping Progress */}
                {subtotal < 100 && (
                  <div className="mb-6 p-4 bg-slate-700/30 rounded-xl border border-slate-600/30">
                    <div className="flex justify-between text-sm text-gray-300 mb-2">
                      <span>Add ${(100 - subtotal).toFixed(2)} for free shipping!</span>
                      <span>{Math.round((subtotal / 100) * 100)}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                        style={{ width: `${(subtotal / 100) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-cyan-500/25 mb-4">
                  Proceed to Checkout
                </button>
                
                <p className="text-xs text-gray-400 text-center">
                  Secure checkout · Encrypted payment · Money-back guarantee
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

// src/pages/Cart.jsx - Connect to real API
import { useCart } from '../context/CartContext';
import { checkout } from '../api';

export default function Cart() {
  const { 
    cartItems, 
    cartCount, 
    removeItemFromCart, 
    updateItemQuantity,
    clearCart 
  } = useCart();

  const handleCheckout = async () => {
    try {
      // This would open your checkout form
      console.log('Proceeding to checkout with:', cartItems);
      
      // For now, let's simulate a checkout
      const receipt = await checkout(cartItems, {
        email: 'customer@example.com',
        name: 'Test Customer'
      });
      
      console.log('Checkout successful:', receipt);
      clearCart(); // Clear cart after successful checkout
      
      // Show success message or redirect
      alert('Order placed successfully!');
      
    } catch (error) {
      console.error('Checkout failed:', error);
    }
  };

  // Update the checkout button in your JSX:
  // Change this line in the cart-footer section:
  <button 
    className="checkout-btn" 
    onClick={handleCheckout}
  >
    Proceed to Checkout
  </button>
  }
const CartLoading = () => (
  <div className="min-h-screen flex items-center justify-center">
    <motion.div
      className="text-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl mx-auto mb-6 flex items-center justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <ShoppingBag className="w-10 h-10 text-white" />
      </motion.div>
      <h3 className="text-2xl font-bold text-white mb-2">Loading Cart</h3>
      <p className="text-gray-400">Getting your items ready...</p>
    </motion.div>
  </div>
);

