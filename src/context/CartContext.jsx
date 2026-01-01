import React, { createContext, useContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify'

const CartContext = createContext()

export const useCart = () => useContext(CartContext)

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])
  const [cartCount, setCartCount] = useState(0)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('serviceCart')
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        setCart(parsedCart)
        setCartCount(parsedCart.length)
      } catch (error) {
        console.error('Error loading cart:', error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('serviceCart', JSON.stringify(cart))
    setCartCount(cart.length)
  }, [cart])

  // Add item to cart
  const addToCart = (service) => {
    const existingItem = cart.find(item => item.id === service.id)
    
    if (existingItem) {
      // If item exists, increase quantity
      setCart(cart.map(item =>
        item.id === service.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
      toast.info(`➕ ${service.name} quantity increased!`)
    } else {
      // Add new item to cart
      const cartItem = {
        ...service,
        quantity: 1,
        addedDate: new Date().toISOString(),
        bookingDate: null,
        bookingTime: null
      }
      setCart([...cart, cartItem])
      toast.success(`🛒 ${service.name} added to cart!`)
    }
  }

  // Remove item from cart
  const removeFromCart = (serviceId) => {
    const service = cart.find(item => item.id === serviceId)
    setCart(cart.filter(item => item.id !== serviceId))
    toast.error(`🗑️ ${service?.name || 'Item'} removed from cart`)
  }

  // Update item quantity
  const updateQuantity = (serviceId, quantity) => {
    if (quantity < 1) {
      removeFromCart(serviceId)
      return
    }
    setCart(cart.map(item =>
      item.id === serviceId ? { ...item, quantity } : item
    ))
  }

  // Clear entire cart
  const clearCart = () => {
    setCart([])
    toast.info('🛒 Cart cleared!')
  }

  // Calculate cart total
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  // Calculate total items (sum of quantities)
  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  // Check if service is in cart
  const isInCart = (serviceId) => {
    return cart.some(item => item.id === serviceId)
  }

  // Add booking details to cart item
  const addBookingDetails = (serviceId, bookingDetails) => {
    setCart(cart.map(item =>
      item.id === serviceId
        ? { ...item, ...bookingDetails }
        : item
    ))
  }

  return (
    <CartContext.Provider value={{
      cart,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getTotalItems,
      isInCart,
      addBookingDetails
    }}>
      {children}
    </CartContext.Provider>
  )
}