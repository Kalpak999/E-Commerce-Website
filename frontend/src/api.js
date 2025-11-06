// src/api.js
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

// Create axios instance with better timeout settings
const api = axios.create({
  baseURL: API_BASE,
  timeout: 8000, // Increased timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Enhanced error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.message);
    return Promise.reject(error);
  }
);

// Products API with better error handling
export const getProducts = async () => {
  try {
    console.log('🔄 Fetching products from local backend...');
    const response = await api.get('/products');
    console.log('✅ Products loaded from local backend');
    return response.data;
  } catch (error) {
    console.log('🔄 Local backend unavailable, trying Fake Store API...');
    return await getFakeStoreProducts();
  }
};

// Enhanced Fake Store API with timeout protection
const getFakeStoreProducts = async () => {
  try {
    // Create a timeout promise
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Request timeout')), 5000)
    );

    // Race between API call and timeout
    const response = await Promise.race([
      axios.get('https://fakestoreapi.com/products', { timeout: 5000 }),
      timeoutPromise
    ]);

    console.log('✅ Products loaded from Fake Store API');
    return response.data.map(product => ({
      id: product.id,
      name: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
      rating: { rate: product.rating?.rate || 4.5, count: product.rating?.count || 100 },
      description: product.description
    }));
  } catch (error) {
    console.log('🔄 Fake Store API unavailable, using mock data...');
    return getMockProducts();
  }
};

// Enhanced mock products
const getMockProducts = () => {
  console.log('✅ Using mock product data');
  return [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: 299.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      category: "electronics",
      rating: { rate: 4.8, count: 150 },
      description: "Noise-cancelling wireless headphones with premium sound quality"
    },
    {
      id: 2,
      name: "Luxury Watch Collection",
      price: 899.99,
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop",
      category: "jewelery",
      rating: { rate: 4.9, count: 89 },
      description: "Automatic mechanical watch with sapphire crystal"
    },
    {
      id: 3,
      name: "Designer Sunglasses",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
      category: "accessories",
      rating: { rate: 4.7, count: 203 },
      description: "UV protection with polarized lenses"
    },
    {
      id: 4,
      name: "Artisan Ceramic Collection",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=400&h=400&fit=crop",
      category: "home",
      rating: { rate: 4.6, count: 78 },
      description: "Handcrafted ceramic pieces with unique glazes"
    },
    {
      id: 5,
      name: "Organic Linen Bedding Set",
      price: 179.99,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
      category: "home",
      rating: { rate: 4.7, count: 134 },
      description: "GOTS certified organic linen bedding"
    },
    {
      id: 6,
      name: "Minimalist Timepiece",
      price: 249.99,
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop",
      category: "accessories",
      rating: { rate: 4.8, count: 95 },
      description: "Swiss movement with sapphire crystal"
    }
  ];
};

// Cart API functions
export const getCart = async () => {
  try {
    const response = await api.get('/cart');
    return response.data;
  } catch (error) {
    console.log('Using mock cart data');
    return [];
  }
};

export const addToCart = async (productId, quantity = 1) => {
  try {
    const response = await api.post('/cart', {
      productId,
      qty: quantity
    });
    return response.data;
  } catch (error) {
    console.log('Mock add to cart');
    // Return mock success response
    return [{ productId, qty: quantity }];
  }
};

export const removeFromCart = async (productId) => {
  try {
    await api.delete(`/cart/${productId}`);
  } catch (error) {
    console.log('Mock remove from cart');
    // Mock success
  }
};

export const updateCartQuantity = async (productId, quantity) => {
  try {
    const response = await api.put(`/cart/${productId}`, {
      qty: quantity
    });
    return response.data;
  } catch (error) {
    console.log('Mock update cart quantity');
    // Return mock updated cart
    return [{ productId, qty: quantity }];
  }
};

// Checkout API
export const checkout = async (cartItems, customerInfo) => {
  try {
    const response = await api.post('/checkout', {
      cartItems,
      customerInfo
    });
    return response.data;
  } catch (error) {
    console.log('Mock checkout');
    // Return mock receipt
    return {
      orderId: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      total: cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0),
      timestamp: new Date().toISOString(),
      items: cartItems
    };
  }
};