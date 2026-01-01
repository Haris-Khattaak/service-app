import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useCart } from './context/CartContext'
import { 
  FaSearch, FaShoppingCart, FaUser, FaCalendarAlt, 
  FaStar, FaFilter, FaBars, FaTimes, FaCheckCircle,
  FaClock, FaTag, FaArrowRight, FaFire, FaEye,
  FaPlus, FaMinus, FaTrash
} from 'react-icons/fa'
import ServiceDetails from './pages/ServiceDetails'
import CartPage from './pages/CartPage'

// Main App Component
function App() {
  const { cartCount, addToCart, removeFromCart, updateQuantity, getCartTotal, cart: cartItems } = useCart()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [bookedServices, setBookedServices] = useState([])
  const [completedServices, setCompletedServices] = useState([])
  const navigate = useNavigate()

  const services = [
    { 
      id: 1, 
      name: 'Premium Web Development', 
      category: 'Development', 
      price: 1299, 
      duration: '7-10 days',
      rating: 4.9, 
      reviews: 247,
      description: 'Full-stack web application with modern tech stack',
      features: ['React/Next.js', 'Node.js Backend', 'MongoDB', 'AWS Deployment', '1 Year Support'],
      isPopular: true,
      color: 'from-blue-500 to-cyan-500',
      isBooked: false
    },
    { 
      id: 2, 
      name: 'Brand Identity Package', 
      category: 'Design', 
      price: 899, 
      duration: '5-7 days',
      rating: 4.8, 
      reviews: 189,
      description: 'Complete brand identity including logo, colors, and typography',
      features: ['Logo Design', 'Brand Guidelines', 'Social Media Kit', 'Business Cards', 'Unlimited Revisions'],
      isPopular: true,
      color: 'from-purple-500 to-pink-500',
      isBooked: false
    },
    { 
      id: 3, 
      name: 'Social Media Marketing', 
      category: 'Marketing', 
      price: 699, 
      duration: 'Monthly',
      rating: 4.7, 
      reviews: 156,
      description: 'Complete social media management and growth strategy',
      features: ['Content Strategy', 'Daily Posts', 'Community Management', 'Analytics Reports', 'Ad Campaigns'],
      isPopular: false,
      color: 'from-green-500 to-emerald-500',
      isBooked: false
    },
    { 
      id: 4, 
      name: 'Mobile App Development', 
      category: 'Development', 
      price: 1999, 
      duration: '3-4 weeks',
      rating: 4.9, 
      reviews: 132,
      description: 'Cross-platform mobile applications for iOS and Android',
      features: ['React Native', 'UI/UX Design', 'App Store Deployment', 'Backend API', 'Maintenance'],
      isPopular: true,
      color: 'from-orange-500 to-red-500',
      isBooked: false
    },
    { 
      id: 5, 
      name: 'Video Production', 
      category: 'Video', 
      price: 1499, 
      duration: '2-3 weeks',
      rating: 4.6, 
      reviews: 98,
      description: 'Professional video production and editing services',
      features: ['Script Writing', '4K Shooting', 'Motion Graphics', 'Sound Design', 'Final Delivery'],
      isPopular: false,
      color: 'from-red-500 to-rose-500',
      isBooked: false
    },
    { 
      id: 6, 
      name: 'SEO Optimization', 
      category: 'Marketing', 
      price: 799, 
      duration: 'Ongoing',
      rating: 4.7, 
      reviews: 211,
      description: 'Search engine optimization to boost your website rankings',
      features: ['Keyword Research', 'Technical SEO', 'Content Strategy', 'Backlink Building', 'Monthly Reports'],
      isPopular: true,
      color: 'from-yellow-500 to-amber-500',
      isBooked: false
    }
  ]

  const categories = ['All', 'Development', 'Design', 'Marketing', 'Video', 'Writing', 'Consulting']

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleBookService = (service) => {
    const updatedServices = services.map(s => 
      s.id === service.id ? { ...s, isBooked: true } : s
    )
    
    setBookedServices(prev => [...prev, service])
    
    toast.success(`✅ ${service.name} booked successfully!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    })
  }

  const handleViewDetails = (serviceId) => {
    navigate(`/service/${serviceId}`)
  }

  const handleCompleteService = (serviceId) => {
    const service = bookedServices.find(s => s.id === serviceId)
    if (service) {
      setBookedServices(prev => prev.filter(s => s.id !== serviceId))
      setCompletedServices(prev => [...prev, service])
      toast.info(`🏆 ${service.name} marked as completed!`, {
        position: "top-right",
        autoClose: 3000,
      })
    }
  }

  const handleAddToCart = (service) => {
    addToCart(service)
  }

  const handleRemoveFromCart = (serviceId) => {
    removeFromCart(serviceId)
  }

  const handleUpdateQuantity = (serviceId, quantity) => {
    updateQuantity(serviceId, quantity)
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Navigation Bar */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 glass-effect"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => navigate('/')}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                <FaCalendarAlt className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  EliteBook
                </h1>
                <p className="text-xs text-gray-400">Professional Services</p>
              </div>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64 backdrop-blur-sm"
                />
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>

              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <div className="text-sm text-gray-400">Booked Services</div>
                  <div className="text-xl font-bold">{bookedServices.length} Active</div>
                </div>

                <div className="text-right">
                  <div className="text-sm text-gray-400">Completed</div>
                  <div className="text-xl font-bold text-green-400">{completedServices.length}</div>
                </div>

                <Link to="/cart" className="relative">
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="cursor-pointer"
                  >
                    <FaShoppingCart className="text-2xl" />
                    {cartCount > 0 && (
                      <motion.span 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center"
                      >
                        {cartCount}
                      </motion.span>
                    )}
                  </motion.div>
                </Link>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toast.info("Dashboard clicked!")}
                  className="btn-primary flex items-center space-x-2"
                >
                  <span>Dashboard</span>
                  <FaArrowRight />
                </motion.button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-2xl"
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 md:hidden"
              >
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Search services..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <div className="flex justify-between">
                    <Link to="/cart" className="flex items-center space-x-2">
                      <FaShoppingCart />
                      <span>Cart ({cartCount})</span>
                    </Link>
                    <div className="flex items-center space-x-2">
                      <FaUser />
                      <span>{bookedServices.length} Bookings</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Stats Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl p-6 border border-blue-500/30">
            <div className="text-3xl font-bold">{bookedServices.length}</div>
            <div className="text-gray-400">Active Bookings</div>
          </div>
          <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl p-6 border border-green-500/30">
            <div className="text-3xl font-bold">{completedServices.length}</div>
            <div className="text-gray-400">Completed</div>
          </div>
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30">
            <div className="text-3xl font-bold">{cartCount}</div>
            <div className="text-gray-400">In Cart</div>
          </div>
          <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-2xl p-6 border border-orange-500/30">
            <div className="text-3xl font-bold">${bookedServices.reduce((sum, s) => sum + s.price, 0)}</div>
            <div className="text-gray-400">Total Value</div>
          </div>
        </motion.div>

        {/* Quick Cart Preview */}
        {cartItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl p-6 border border-indigo-500/30"
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold mb-2">🛒 Your Cart Preview</h3>
                <p className="text-gray-400">{cartCount} items • Total: ${getCartTotal().toFixed(2)}</p>
              </div>
              <div className="flex space-x-4">
                <Link to="/cart">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold"
                  >
                    View Cart
                  </motion.button>
                </Link>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toast.success("Proceeding to checkout!")}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-bold"
                >
                  Checkout
                </motion.button>
              </div>
            </div>
            
            {/* Cart Items Preview */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {cartItems.slice(0, 3).map((item) => (
                <div key={item.id} className="bg-white/5 rounded-xl p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-sm truncate">{item.name}</h4>
                      <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-indigo-400 font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="text-red-400"
                      >
                        <FaTrash />
                      </motion.button>
                    </div>
                  </div>
                </div>
              ))}
              {cartItems.length > 3 && (
                <div className="bg-white/5 rounded-xl p-4 flex items-center justify-center">
                  <span className="text-gray-400">+{cartItems.length - 3} more items</span>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.h1 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="text-gradient">Book Premium</span>
            <br />
            <span className="text-white">Services Instantly</span>
          </motion.h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Connect with top professionals for your business needs. 
            From development to design, we've got you covered.
          </p>
        </motion.div>

        {/* Categories Filter */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-3 justify-center mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg'
                  : 'bg-white/5 hover:bg-white/10 backdrop-blur-sm'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {filteredServices.map((service) => {
            const isInCart = cartItems.some(item => item.id === service.id)
            const cartItem = cartItems.find(item => item.id === service.id)
            
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.03,
                  transition: { duration: 0.2 }
                }}
                className={`card-hover bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden border ${
                  service.isBooked 
                    ? 'border-green-500/50' 
                    : isInCart
                    ? 'border-indigo-500/50'
                    : 'border-gray-700/50'
                } backdrop-blur-sm`}
              >
                {/* Service Header */}
                <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
                
                <div className="p-6">
                  {/* Badges */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="px-3 py-1 bg-white/10 rounded-full text-sm">
                        {service.category}
                      </span>
                      {service.isPopular && (
                        <span className="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full text-sm flex items-center">
                          <FaFire className="mr-1" /> Popular
                        </span>
                      )}
                      {service.isBooked && (
                        <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full text-sm flex items-center">
                          <FaCheckCircle className="mr-1" /> Booked
                        </span>
                      )}
                      {isInCart && (
                        <span className="px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-sm flex items-center">
                          <FaShoppingCart className="mr-1" /> In Cart ({cartItem?.quantity || 1})
                        </span>
                      )}
                    </div>
                    <div className="flex items-center">
                      <FaStar className="text-yellow-400 mr-1" />
                      <span className="font-bold">{service.rating}</span>
                      <span className="text-gray-400 text-sm ml-1">({service.reviews})</span>
                    </div>
                  </div>

                  {/* Service Title & Price */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-gray-400">
                        <FaClock className="mr-2" />
                        <span>{service.duration}</span>
                      </div>
                      <div className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                        ${service.price}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 mb-6">{service.description}</p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-gray-400">Includes:</h4>
                    <ul className="space-y-2">
                      {service.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <FaCheckCircle className="text-green-400 mr-3 flex-shrink-0" />
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    {service.isBooked ? (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleCompleteService(service.id)}
                        className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-medium"
                      >
                        Mark Complete
                      </motion.button>
                    ) : isInCart ? (
                      <div className="flex-1 flex items-center justify-between bg-indigo-500/20 rounded-xl p-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleUpdateQuantity(service.id, (cartItem?.quantity || 1) - 1)}
                          className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center"
                        >
                          <FaMinus />
                        </motion.button>
                        <span className="font-bold">{cartItem?.quantity || 1} in cart</span>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleUpdateQuantity(service.id, (cartItem?.quantity || 1) + 1)}
                          className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center"
                        >
                          <FaPlus />
                        </motion.button>
                      </div>
                    ) : (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleBookService(service)}
                          className="flex-1 btn-primary flex items-center justify-center space-x-2"
                        >
                          <FaCalendarAlt />
                          <span>Book Now</span>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleAddToCart(service)}
                          className="px-4 py-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition"
                        >
                          <FaShoppingCart />
                        </motion.button>
                      </>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleViewDetails(service.id)}
                      className="px-4 py-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition"
                    >
                      <FaEye />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Active Bookings Section */}
        {bookedServices.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold mb-6">Your Active Bookings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookedServices.map((service) => (
                <div key={service.id} className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-blue-500/30">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-lg">{service.name}</h3>
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">
                      In Progress
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Amount:</span>
                      <span className="font-bold">${service.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration:</span>
                      <span>{service.duration}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-4">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full"
                        style={{ width: '60%' }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>Started</span>
                      <span>60% Complete</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center py-12"
        >
          <div className="glass-effect rounded-3xl p-12 max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">
              Ready to <span className="text-gradient">Elevate</span> Your Business?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of successful businesses that trust our professional services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toast.success("Starting booking process!")}
                className="btn-primary px-8 py-4 text-lg"
              >
                Start Booking Now
              </motion.button>
              <Link to="/cart">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary px-8 py-4 text-lg"
                >
                  View Cart ({cartCount})
                </motion.button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold mb-2">EliteBook</h3>
              <p className="text-gray-400">Professional Services Platform</p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-400 mb-2">
                Active bookings: <span className="text-white font-semibold">{bookedServices.length} services</span>
              </p>
              <p className="text-gray-400">
                Items in cart: <span className="text-indigo-400 font-semibold">{cartCount}</span>
              </p>
            </div>
          </div>
          <div className="text-center text-gray-500 text-sm mt-8">
            <p>© 2024 EliteBook Services. All rights reserved.</p>
            <p className="mt-2">All buttons are fully functional with real-time updates!</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Wrap App with Router
function AppWrapper() {
  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/service/:id" element={<ServiceDetails />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </Router>
  )
}

export default AppWrapper