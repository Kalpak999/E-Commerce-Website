// src/components/ReceiptModal.jsx
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Download, 
  Printer, 
  Share2, 
  Truck, 
  Mail,
  Sparkles,
  Home,
  ShoppingBag
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ReceiptModal({ isOpen, onClose, orderData }) {
  if (!isOpen) return null;

  // Mock order data if none provided
  const order = orderData || {
    id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    date: new Date().toISOString(),
    items: [
      { id: 1, name: 'Premium Wireless Headphones', price: 299.99, quantity: 1, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop' },
      { id: 2, name: 'Luxury Watch', price: 899.99, quantity: 1, image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=100&h=100&fit=crop' }
    ],
    total: 1299.98,
    shipping: {
      method: 'Express Shipping',
      address: '123 Main St, New York, NY 10001',
      estimatedDelivery: '2024-12-28'
    },
    customer: {
      name: 'John Doe',
      email: 'john.doe@example.com'
    }
  };

  const subtotal = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = order.shipping.method === 'Standard Shipping' ? 4.99 : 
                  order.shipping.method === 'Express Shipping' ? 9.99 : 19.99;
  const tax = subtotal * 0.08;

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `My Order ${order.id}`,
          text: `I just placed an order on Vibe Commerce! Order ID: ${order.id}`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`Order ID: ${order.id}\nTotal: $${order.total.toFixed(2)}`);
      alert('Order details copied to clipboard!');
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border border-slate-700/50 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
      >
        {/* Header */}
        <div className="relative p-8 text-center border-b border-slate-700/50 bg-gradient-to-r from-cyan-500/10 to-blue-500/10">
          <motion.div
            className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <CheckCircle2 className="w-10 h-10 text-white" />
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-500/30 rounded-full px-4 py-2 mb-4">
              <Sparkles className="w-4 h-4 text-green-400" />
              <span className="text-green-400 text-sm font-medium">Order Confirmed!</span>
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-2">Thank You for Your Order!</h2>
            <p className="text-gray-400">
              Your order has been confirmed and will be shipped soon.
            </p>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-8 max-h-[60vh] overflow-y-auto">
          {/* Order Summary */}
          <motion.div
            className="mb-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Order Summary</h3>
                <p className="text-gray-400">Order #{order.id}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">
                  ${order.total.toFixed(2)}
                </p>
                <p className="text-gray-400 text-sm">
                  {new Date(order.date).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Order Items */}
            <div className="space-y-4 mb-6">
              {order.items.map((item, index) => (
                <motion.div
                  key={item.id}
                  className="flex items-center gap-4 p-4 bg-slate-700/30 rounded-xl border border-slate-600/30"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg bg-slate-600/50"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-white mb-1">{item.name}</h4>
                    <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-white font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Order Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Shipping Information */}
              <motion.div
                className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Truck className="w-5 h-5 text-cyan-400" />
                  <h4 className="font-semibold text-white">Shipping Details</h4>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-white">{order.customer.name}</p>
                  <p className="text-gray-400">{order.shipping.address}</p>
                  <p className="text-cyan-400">{order.shipping.method}</p>
                  <p className="text-gray-400">
                    Estimated delivery: {new Date(order.shipping.estimatedDelivery).toLocaleDateString()}
                  </p>
                </div>
              </motion.div>

              {/* Payment Summary */}
              <motion.div
                className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Mail className="w-5 h-5 text-cyan-400" />
                  <h4 className="font-semibold text-white">Order Summary</h4>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Shipping</span>
                    <span className="text-white">${shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Tax</span>
                    <span className="text-white">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-slate-600 pt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-white">Total</span>
                      <span className="text-cyan-400">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            className="p-6 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              What's Next?
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              {[
                { step: '1', text: 'Order confirmation email sent' },
                { step: '2', text: 'Package preparation in progress' },
                { step: '3', text: 'Tracking number will be emailed' }
              ].map((item) => (
                <div key={item.step} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-cyan-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    {item.step}
                  </div>
                  <span className="text-gray-300">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Footer Actions */}
        <motion.div
          className="p-6 border-t border-slate-700/50 bg-slate-800/50"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="flex flex-col sm:flex-row gap-3 justify-between">
            <div className="flex gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors duration-300"
              >
                <Printer className="w-4 h-4" />
                Print
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors duration-300"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>
            
            <div className="flex gap-3">
              <Link
                to="/"
                onClick={onClose}
                className="flex items-center gap-2 px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors duration-300"
              >
                <Home className="w-4 h-4" />
                Home
              </Link>
              <Link
                to="/"
                onClick={onClose}
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
              >
                <ShoppingBag className="w-4 h-4" />
                Continue Shopping
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}