// src/components/CheckoutForm.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CreditCard, 
  Lock, 
  Shield, 
  Truck, 
  CheckCircle2,
  ArrowRight,
  Sparkles 
} from 'lucide-react';

// In src/components/CheckoutForm.jsx - Update the form submission:
const handleSubmit = async (e) => {
  e.preventDefault();
  setProcessing(true);
  
  try {
    const orderData = await checkout(cart, formData);
    console.log('Order successful:', orderData);
    
    // Call the parent onSubmit with the order data
    await onSubmit(orderData);
    
  } catch (error) {
    console.error('Checkout error:', error);
    alert('Checkout failed. Please try again.');
  } finally {
    setProcessing(false);
  }
};

export default function CheckoutForm({ cart, total, onClose, onSubmit }) {
  const [step, setStep] = useState(1);
  const [processing, setProcessing] = useState(false);
  const [formData, setFormData] = useState({
    // Step 1: Contact Information
    email: '',
    phone: '',
    
    // Step 2: Shipping Address
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
    
    // Step 3: Payment
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
    
    // Step 4: Review
    shippingMethod: 'standard',
    agreeToTerms: false
  });

  const steps = [
    { number: 1, title: 'Contact', icon: '📧' },
    { number: 2, title: 'Shipping', icon: '🏠' },
    { number: 3, title: 'Payment', icon: '💳' },
    { number: 4, title: 'Review', icon: '👁️' }
  ];

  const shippingMethods = [
    { id: 'standard', name: 'Standard Shipping', price: 4.99, days: '5-7 business days' },
    { id: 'express', name: 'Express Shipping', price: 9.99, days: '2-3 business days' },
    { id: 'overnight', name: 'Overnight Shipping', price: 19.99, days: 'Next business day' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);
    
    try {
      await onSubmit(formData);
      // Success handling is done in parent component
    } catch (error) {
      console.error('Checkout error:', error);
    } finally {
      setProcessing(false);
    }
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shippingCost = shippingMethods.find(s => s.id === formData.shippingMethod)?.price || 0;
  const tax = subtotal * 0.08;
  const finalTotal = subtotal + shippingCost + tax;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-medium">Secure Checkout</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Complete Your Order</h1>
          <p className="text-gray-400">Final step to experience premium quality</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Checkout Form */}
          <div className="lg:col-span-2">
            <motion.div
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              {/* Progress Steps */}
              <div className="p-6 border-b border-slate-700/50">
                <div className="flex items-center justify-between">
                  {steps.map((stepItem, index) => (
                    <div key={stepItem.number} className="flex items-center">
                      <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                        step >= stepItem.number
                          ? 'bg-cyan-500 border-cyan-500 text-white'
                          : 'bg-slate-700 border-slate-600 text-gray-400'
                      }`}>
                        {step > stepItem.number ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <span>{stepItem.icon}</span>
                        )}
                      </div>
                      <span className={`ml-2 font-medium hidden sm:block ${
                        step >= stepItem.number ? 'text-cyan-400' : 'text-gray-400'
                      }`}>
                        {stepItem.title}
                      </span>
                      {index < steps.length - 1 && (
                        <div className={`w-8 h-0.5 mx-4 ${
                          step > stepItem.number ? 'bg-cyan-500' : 'bg-slate-600'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Form Steps */}
              <form onSubmit={handleSubmit} className="p-6">
                <AnimatePresence mode="wait">
                  {/* Step 1: Contact Information */}
                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">Contact Information</h3>
                        <p className="text-gray-400">We'll use this to send order confirmation and updates</p>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                            placeholder="your@email.com"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                            placeholder="+1 (555) 000-0000"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Shipping Address */}
                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">Shipping Address</h3>
                        <p className="text-gray-400">Where should we deliver your premium items?</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            First Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                            placeholder="John"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                            placeholder="Doe"
                          />
                        </div>
                        
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Street Address *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.address}
                            onChange={(e) => handleInputChange('address', e.target.value)}
                            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                            placeholder="123 Main Street"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            City *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.city}
                            onChange={(e) => handleInputChange('city', e.target.value)}
                            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                            placeholder="New York"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            ZIP Code *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.zipCode}
                            onChange={(e) => handleInputChange('zipCode', e.target.value)}
                            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                            placeholder="10001"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Payment Information */}
                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">Payment Method</h3>
                        <p className="text-gray-400">Your payment information is encrypted and secure</p>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Name on Card *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.nameOnCard}
                            onChange={(e) => handleInputChange('nameOnCard', e.target.value)}
                            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                            placeholder="John Doe"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Card Number *
                          </label>
                          <div className="relative">
                            <CreditCard className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                              type="text"
                              required
                              value={formData.cardNumber}
                              onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                              className="w-full pl-12 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                              placeholder="1234 5678 9012 3456"
                              maxLength={19}
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                              Expiry Date *
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.expiryDate}
                              onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                              placeholder="MM/YY"
                              maxLength={5}
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                              CVV *
                            </label>
                            <div className="relative">
                              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                              <input
                                type="text"
                                required
                                value={formData.cvv}
                                onChange={(e) => handleInputChange('cvv', e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                                placeholder="123"
                                maxLength={4}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Security Badge */}
                      <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                        <Shield className="w-5 h-5 text-green-400" />
                        <div>
                          <p className="text-green-400 font-medium">Secure Payment</p>
                          <p className="text-green-400/70 text-sm">Your payment information is encrypted</p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Review Order */}
                  {step === 4 && (
                    <motion.div
                      key="step-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">Review Your Order</h3>
                        <p className="text-gray-400">Please confirm everything looks right before placing your order</p>
                      </div>

                      {/* Shipping Method */}
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Shipping Method</h4>
                        <div className="space-y-3">
                          {shippingMethods.map((method) => (
                            <label
                              key={method.id}
                              className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                                formData.shippingMethod === method.id
                                  ? 'border-cyan-500 bg-cyan-500/10'
                                  : 'border-slate-600 bg-slate-700/30 hover:border-slate-500'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <input
                                  type="radio"
                                  name="shippingMethod"
                                  value={method.id}
                                  checked={formData.shippingMethod === method.id}
                                  onChange={(e) => handleInputChange('shippingMethod', e.target.value)}
                                  className="text-cyan-500 focus:ring-cyan-500"
                                />
                                <div>
                                  <p className="text-white font-medium">{method.name}</p>
                                  <p className="text-gray-400 text-sm">{method.days}</p>
                                </div>
                              </div>
                              <p className="text-white font-semibold">${method.price.toFixed(2)}</p>
                            </label>
                          ))}
                        </div>
                      </div>

                      {/* Terms Agreement */}
                      <div className="flex items-start gap-3 p-4 bg-slate-700/30 rounded-xl border border-slate-600">
                        <input
                          type="checkbox"
                          required
                          checked={formData.agreeToTerms}
                          onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
                          className="mt-1 text-cyan-500 focus:ring-cyan-500"
                        />
                        <div>
                          <p className="text-white font-medium">
                            I agree to the Terms of Service and Privacy Policy
                          </p>
                          <p className="text-gray-400 text-sm mt-1">
                            By placing your order, you agree to our terms and conditions
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6 border-t border-slate-700/50">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={step === 1}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      step === 1
                        ? 'bg-slate-700 text-gray-500 cursor-not-allowed'
                        : 'bg-slate-700 hover:bg-slate-600 text-white'
                    }`}
                  >
                    Back
                  </button>

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={processing || !formData.agreeToTerms}
                      className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {processing ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          Place Order · ${finalTotal.toFixed(2)}
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>
            </motion.div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 sticky top-8"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold text-white mb-6">Order Summary</h3>
              
              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-80 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.productId} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg bg-slate-700/50"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium text-sm truncate">
                        {item.name}
                      </p>
                      <p className="text-gray-400 text-sm">
                        Qty: {item.qty} × ${item.price.toFixed(2)}
                      </p>
                    </div>
                    <p className="text-white font-semibold">
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Order Totals */}
              <div className="space-y-3 border-t border-slate-700/50 pt-4">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-gray-300">
                  <span>Shipping</span>
                  <span className={shippingCost === 0 ? 'text-green-400' : ''}>
                    {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                
                <div className="flex justify-between text-gray-300">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-slate-700/50 pt-3">
                  <div className="flex justify-between text-lg font-bold text-white">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Trust Features */}
              <div className="mt-6 space-y-3">
                {[
                  { icon: Truck, text: 'Free returns within 30 days' },
                  { icon: Shield, text: '2-year warranty included' },
                  { icon: Lock, text: 'Secure encrypted payment' }
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-sm text-gray-400">
                    <feature.icon className="w-4 h-4" />
                    <span>{feature.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}