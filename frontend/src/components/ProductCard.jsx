// src/components/ProductCard.jsx
import { motion } from 'framer-motion';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { useState } from 'react';

export default function ProductCard({ product, onAdd }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product) return null;

  return (
    <motion.div
      className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/80 rounded-2xl p-6 backdrop-blur-sm border border-slate-700/50 hover:border-cyan-400/30 transition-all duration-500 h-full flex flex-col overflow-hidden shadow-2xl"
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Premium Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
          Premium
        </span>
      </div>

      {/* Wishlist Button */}
      <button
        onClick={() => setIsWishlisted(!isWishlisted)}
        className={`absolute top-4 right-4 z-10 p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
          isWishlisted 
            ? 'bg-red-500/20 text-red-400 border-red-400/30' 
            : 'bg-white/10 text-white/60 border-white/20 hover:bg-white/20'
        } border`}
      >
        <Heart 
          size={18} 
          fill={isWishlisted ? "currentColor" : "none"}
        />
      </button>

      {/* Product Image with Hover Effect */}
      <div className="relative mb-4">
        <motion.div
          className="w-32 h-32 mx-auto relative"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <img
            src={product.image || "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop"}
            alt={product.name}
            className="w-full h-full object-contain rounded-xl bg-gradient-to-br from-slate-700/50 to-slate-800/50 p-4"
            onError={e => e.target.src = "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop"}
          />
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0 }}
          />
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col">
        {/* Category */}
        <span className="text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2 block text-center">
          {product.category || 'Luxury'}
        </span>

        {/* Product Name */}
        <h3 className="text-lg font-bold text-center mb-3 text-white line-clamp-2 leading-tight">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center justify-center gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={14}
              className={`${
                star <= 4 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'
              }`}
            />
          ))}
          <span className="text-sm text-gray-400 ml-1">4.8</span>
        </div>

        {/* Price */}
        <div className="mb-4">
          <p className="text-3xl font-bold text-center text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">
            ${product.price?.toFixed(2)}
          </p>
          <p className="text-xs text-gray-400 text-center">Free Shipping</p>
        </div>

        {/* Stock Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <span>Limited Stock</span>
            <span>78%</span>
          </div>
          <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: '78%' }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </div>

        {/* Add to Cart Button */}
        <motion.button
          onClick={() => onAdd(product)}
          className="group relative w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 overflow-hidden shadow-lg hover:shadow-cyan-500/25"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-center gap-2">
            <ShoppingBag size={18} />
            <span>Add to Cart</span>
          </div>
          
          {/* Shine effect */}
          <div className="absolute inset-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000" />
        </motion.button>
      </div>

      {/* Floating particles effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0 }}
      >
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400/30 rounded-full"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
              x: [0, (i - 1) * 40],
              y: [0, -20 + i * 10],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}