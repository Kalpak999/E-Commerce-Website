// src/components/CartItem.jsx
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus } from 'lucide-react';

export default function CartItem({ item, onRemove, onUpdateQuantity }) {
  return (
    <motion.div
      className="flex items-center gap-4 p-6 hover:bg-slate-700/30 transition-colors duration-300 group"
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.4 }}
    >
      {/* Product Image */}
      <div className="relative">
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 object-cover rounded-xl bg-slate-700/50"
        />
        <motion.div
          className="absolute -top-2 -right-2 bg-cyan-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          {item.qty}
        </motion.div>
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-white truncate mb-1 group-hover:text-cyan-300 transition-colors duration-300">
          {item.name}
        </h3>
        <p className="text-cyan-400 font-bold text-lg mb-2">
          ${item.price.toFixed(2)}
        </p>
        
        {/* Quantity Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onUpdateQuantity(item.productId, item.qty - 1)}
            className="w-8 h-8 flex items-center justify-center bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors duration-200 group/btn"
          >
            <Minus className="w-4 h-4 text-gray-300 group-hover/btn:text-white" />
          </button>
          
          <span className="text-white font-semibold min-w-8 text-center">
            {item.qty}
          </span>
          
          <button
            onClick={() => onUpdateQuantity(item.productId, item.qty + 1)}
            className="w-8 h-8 flex items-center justify-center bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors duration-200 group/btn"
          >
            <Plus className="w-4 h-4 text-gray-300 group-hover/btn:text-white" />
          </button>
        </div>
      </div>

      {/* Total Price & Remove Button */}
      <div className="text-right">
        <p className="text-white font-bold text-lg mb-2">
          ${(item.price * item.qty).toFixed(2)}
        </p>
        <motion.button
          onClick={() => onRemove(item.productId)}
          className="p-2 text-gray-400 hover:text-red-400 transition-colors duration-200 rounded-lg hover:bg-red-400/10 group/remove"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Trash2 className="w-4 h-4 group-hover/remove:scale-110 transition-transform duration-200" />
        </motion.button>
      </div>
    </motion.div>
  );
}