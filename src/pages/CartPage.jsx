import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { 
  FaShoppingCart, FaTrash, FaPlus, FaMinus, 
  FaCalendarAlt, FaClock, FaArrowLeft,
  FaCreditCard, FaTag, FaStar, FaCheckCircle
} from 'react-icons/fa'
import { toast } from 'react-toastify'

const CartPage = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getCartTotal,
    getTotalItems 
  } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('🛒 Your cart is empty!')
      return
    }
    toast.success(`💰 Proceeding to checkout! Total: $${getCartTotal()}`)
    // In real app, navigate to checkout page
  }

  const handleContinueShopping = () => {
    navigate('/')
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="text-9xl mb-6">🛒</div>
            <h1 className="text-4xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Looks like you haven't added any services to your cart yet.
              Explore our premium services and find what you need!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleContinueShopping}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg"
            >
              Browse Services
            </motion.button>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <motion.button
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-400 hover:text-white"
          >
            <FaArrowLeft />
            <span>Back</span>
          </motion.button>
          
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-2">Shopping Cart</h1>
            <p className="text-gray-400">{getTotalItems()} items in cart</p>
          </div>

          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={clearCart}
            className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition"
          >
            Clear All
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    variants={itemVariants}
                    layout
                    exit={{ opacity: 0, x: -100 }}
                    className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700/50 overflow-hidden"
                  >
                    <div className={`h-2 bg-gradient-to-r ${item.color || 'from-blue-500 to-cyan-500'}`}></div>
                    
                    <div className="p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        {/* Service Image/Icon */}
                        <div className="flex-shrink-0">
                          <div className={`w-24 h-24 rounded-xl bg-gradient-to-r ${item.color || 'from-blue-500 to-cyan-500'} flex items-center justify-center text-4xl`}>
                            {item.category === 'Development' && '💻'}
                            {item.category === 'Design' && '🎨'}
                            {item.category === 'Marketing' && '📱'}
                            {item.category === 'Video' && '🎥'}
                            {item.category === 'Writing' && '✍️'}
                            {item.category === 'Consulting' && '💼'}
                          </div>
                        </div>

                        {/* Service Details */}
                        <div className="flex-grow">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                              <div className="flex items-center space-x-4 text-sm text-gray-400">
                                <span className="flex items-center">
                                  <FaStar className="mr-1 text-yellow-400" />
                                  {item.rating || 4.5}
                                </span>
                                <span className="flex items-center">
                                  <FaTag className="mr-1" />
                                  {item.category}
                                </span>
                                <span className="flex items-center">
                                  <FaClock className="mr-1" />
                                  {item.duration}
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-indigo-400">
                                ${(item.price * item.quantity).toFixed(2)}
                              </div>
                              <div className="text-sm text-gray-400">
                                ${item.price} × {item.quantity}
                              </div>
                            </div>
                          </div>

                          <p className="text-gray-300 mb-4">{item.description}</p>

                          {/* Quantity Controls */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-3">
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center"
                                >
                                  <FaMinus />
                                </motion.button>
                                
                                <div className="w-12 text-center">
                                  <span className="text-xl font-bold">{item.quantity}</span>
                                </div>
                                
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center"
                                >
                                  <FaPlus />
                                </motion.button>
                              </div>

                              {/* Add Booking Time */}
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center space-x-2 px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30"
                              >
                                <FaCalendarAlt />
                                <span>Schedule</span>
                              </motion.button>
                            </div>

                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => removeFromCart(item.id)}
                              className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 flex items-center space-x-2"
                            >
                              <FaTrash />
                              <span>Remove</span>
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="sticky top-8 bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700/50 rounded-2xl p-6"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <FaShoppingCart className="mr-3" />
                Order Summary
              </h2>

              {/* Order Details */}
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Subtotal ({getTotalItems()} items)</span>
                  <span className="font-semibold">${getCartTotal().toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Service Fee</span>
                  <span className="font-semibold">$49.99</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Tax (10%)</span>
                  <span className="font-semibold">${(getCartTotal() * 0.1).toFixed(2)}</span>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span>Total</span>
                    <span className="text-2xl text-indigo-400">
                      ${(getCartTotal() + 49.99 + (getCartTotal() * 0.1)).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <div className="flex mb-3">
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    className="flex-grow px-4 py-3 bg-white/5 border border-white/10 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button className="px-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-r-xl font-semibold">
                    Apply
                  </button>
                </div>
                <div className="flex items-center text-sm text-green-400">
                  <FaCheckCircle className="mr-2" />
                  <span>10% discount available for first-time users</span>
                </div>
              </div>

              {/* Checkout Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl font-bold text-lg mb-4 flex items-center justify-center space-x-3"
              >
                <FaCreditCard />
                <span>Proceed to Checkout</span>
              </motion.button>

              {/* Continue Shopping */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleContinueShopping}
                className="w-full bg-white/10 text-white py-3 rounded-xl font-medium border border-white/20 hover:bg-white/20 transition"
              >
                Continue Shopping
              </motion.button>

              {/* Guarantees */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-400">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                    <span>Secure SSL encryption</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-400">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    <span>Money-back guarantee</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-400">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    <span>24/7 customer support</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Recently Viewed */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold mb-6">You might also like</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-indigo-500/50 transition cursor-pointer">
                <div className="w-full h-32 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg mb-4 flex items-center justify-center text-3xl">
                  {item === 1 && '💻'}
                  {item === 2 && '🎨'}
                  {item === 3 && '📱'}
                  {item === 4 && '🎥'}
                </div>
                <h3 className="font-bold mb-2">Related Service {item}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-indigo-400 font-bold">$499</span>
                  <button className="text-sm px-3 py-1 bg-white/10 rounded-lg">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default CartPage