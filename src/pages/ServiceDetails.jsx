import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FaArrowLeft, FaStar, FaClock, FaCheckCircle, 
  FaCalendarAlt, FaUser, FaTag, FaRocket,
  FaShieldAlt, FaHeadset, FaDownload
} from 'react-icons/fa'

const ServiceDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  // Mock service data - In real app, fetch from API
  const service = {
    id: parseInt(id),
    name: 'Premium Web Development',
    category: 'Development',
    price: 1299,
    duration: '7-10 days',
    rating: 4.9,
    reviews: 247,
    description: 'Full-stack web application development using modern technologies like React, Node.js, and MongoDB. We create scalable, high-performance web applications tailored to your business needs.',
    longDescription: `We specialize in building custom web applications that solve real business problems. Our team of expert developers follows industry best practices to deliver clean, maintainable, and scalable code.
    
    From initial consultation to deployment and maintenance, we provide end-to-end solutions. We use agile methodologies to ensure transparency and regular updates throughout the development process.`,
    features: [
      'React/Next.js Frontend Development',
      'Node.js Backend API',
      'MongoDB Database Design',
      'AWS/Cloud Deployment',
      'CI/CD Pipeline Setup',
      'Performance Optimization',
      'Security Implementation',
      '1 Year Technical Support'
    ],
    provider: {
      name: 'Tech Solutions Inc.',
      rating: 4.9,
      completedProjects: 150,
      memberSince: '2018'
    },
    deliveryTime: '7-10 business days',
    revisions: 'Unlimited',
    support: '24/7 Priority Support',
    filesIncluded: ['Source Code', 'Documentation', 'Deployment Guide']
  }

  const handleBookNow = () => {
    alert(`🎉 Successfully booked: ${service.name} for $${service.price}`)
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <motion.button
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-400 hover:text-white mb-8"
        >
          <FaArrowLeft />
          <span>Back to Services</span>
        </motion.button>

        {/* Service Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border border-gray-700/50 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
              <div>
                <span className="px-4 py-2 bg-white/20 rounded-full text-sm mb-4 inline-block">
                  {service.category}
                </span>
                <h1 className="text-4xl font-bold mb-4">{service.name}</h1>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center">
                    <FaStar className="text-yellow-400 mr-2" />
                    <span className="font-bold">{service.rating}</span>
                    <span className="text-gray-300 ml-1">({service.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center">
                    <FaClock className="mr-2" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <FaUser className="mr-2" />
                    <span>Expert Level</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 lg:mt-0">
                <div className="text-5xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                  ${service.price}
                </div>
                <p className="text-gray-300 text-center">One-time payment</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Details */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mb-8"
                >
                  <h2 className="text-2xl font-bold mb-4">Service Description</h2>
                  <p className="text-gray-300 leading-relaxed">{service.longDescription}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mb-8"
                >
                  <h2 className="text-2xl font-bold mb-4">What's Included</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3 p-4 bg-white/5 rounded-xl">
                        <FaCheckCircle className="text-green-400 mt-1 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Provider Info */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white/5 rounded-xl p-6"
                >
                  <h2 className="text-2xl font-bold mb-4">About the Provider</h2>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-2xl font-bold">
                      TS
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{service.provider.name}</h3>
                      <div className="flex items-center space-x-4 text-gray-400">
                        <span>⭐ {service.provider.rating} Rating</span>
                        <span>🎯 {service.provider.completedProjects} Projects</span>
                        <span>📅 Since {service.provider.memberSince}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-300">
                    Top-rated provider with 5+ years of experience in web development.
                    Specializes in creating scalable and high-performance applications.
                  </p>
                </motion.div>
              </div>

              {/* Right Column - Booking Card */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="sticky top-8 bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700/50 rounded-2xl p-6"
                >
                  <h3 className="text-xl font-bold mb-6">Book This Service</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <span className="text-gray-400">Delivery Time</span>
                      <span className="font-semibold">{service.deliveryTime}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <span className="text-gray-400">Revisions</span>
                      <span className="font-semibold">{service.revisions}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <span className="text-gray-400">Support</span>
                      <span className="font-semibold">{service.support}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <span className="text-gray-400">Files Included</span>
                      <span className="font-semibold">{service.filesIncluded.length} items</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleBookNow}
                      className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-cyan-700 transition-all"
                    >
                      Book Now - ${service.price}
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-white/10 text-white py-4 rounded-xl font-bold text-lg border border-white/20 hover:bg-white/20 transition-all"
                    >
                      Add to Cart
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-white/5 text-white py-3 rounded-xl font-medium border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center space-x-2"
                    >
                      <FaHeadset />
                      <span>Contact Provider</span>
                    </motion.button>
                  </div>

                  {/* Guarantees */}
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <FaShieldAlt className="text-green-400" />
                        <span className="text-sm">Money-back guarantee</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <FaRocket className="text-blue-400" />
                        <span className="text-sm">Fast delivery</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <FaDownload className="text-purple-400" />
                        <span className="text-sm">Source files included</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Similar Services */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold mb-6">Similar Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-lg">Service {item}</h3>
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">
                    ${999 + item * 100}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-4">Brief description of similar service...</p>
                <button className="w-full py-2 bg-white/10 rounded-lg hover:bg-white/20 transition">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ServiceDetails