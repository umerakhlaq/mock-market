import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load cart from localStorage on mount - FIXED VERSION
  useEffect(() => {
    console.log('🔄 Loading cart from localStorage...');
    try {
      const savedCart = localStorage.getItem('fakeStore_cart');
      console.log('📦 Retrieved from localStorage:', savedCart);
      
      if (savedCart && savedCart !== 'undefined') {
        const parsedCart = JSON.parse(savedCart);
        console.log('✅ Parsed cart:', parsedCart);
        
        // Validate that it's an array and has the right structure
        if (Array.isArray(parsedCart) && parsedCart.length > 0) {
          setCartItems(parsedCart);
          console.log('🎯 Cart loaded successfully:', parsedCart.length, 'items');
        } else {
          console.log('ℹ️ Cart is empty or invalid format');
          setCartItems([]);
        }
      } else {
        console.log('ℹ️ No cart found in localStorage');
        setCartItems([]);
      }
    } catch (error) {
      console.error('❌ Error loading cart from localStorage:', error);
      // Clear corrupted data
      localStorage.removeItem('fakeStore_cart');
      setCartItems([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save cart to localStorage whenever it changes - FIXED VERSION
  useEffect(() => {
    if (!isLoading) {
      console.log('💾 Saving cart to localStorage:', cartItems);
      
      try {
        if (cartItems.length > 0) {
          localStorage.setItem('fakeStore_cart', JSON.stringify(cartItems));
          console.log('✅ Successfully saved to localStorage');
          
          // Verify it was saved
          const verify = localStorage.getItem('fakeStore_cart');
          console.log('🔍 Verification - retrieved:', verify);
        } else {
          localStorage.removeItem('fakeStore_cart');
          console.log('🗑️ Cart empty, removed from localStorage');
        }
      } catch (error) {
        console.error('❌ Error saving to localStorage:', error);
      }
    }
  }, [cartItems, isLoading]);

  const addToCart = (product) => {
    console.log('🛒 Adding to cart:', product.title);
    
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      let newCart;
      
      if (existing) {
        newCart = prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        console.log('📈 Increased quantity');
      } else {
        newCart = [...prev, { ...product, quantity: 1 }];
        console.log('🆕 Added new item');
      }

      console.log('🛍️ New cart state:', newCart);
      
      // Auto-open cart sidebar when adding first item
      if (prev.length === 0) {
        setTimeout(() => {
          setIsCartOpen(true);
        }, 100);
      }

      return newCart;
    });
  };

  const removeFromCart = (id) => {
    console.log('🗑️ Removing from cart:', id);
    setCartItems((prev) => {
      const newCart = prev.filter((item) => item.id !== id);
      console.log('✅ Removed item');
      return newCart;
    });
  };

  const updateQuantity = (id, newQuantity) => {
    console.log('🔢 Updating quantity:', id, newQuantity);
    setCartItems((prev) => {
      if (newQuantity < 1) {
        const newCart = prev.filter((item) => item.id !== id);
        console.log('❌ Quantity < 1, removing item');
        return newCart;
      }

      const newCart = prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      );
      
      console.log('✅ Updated quantity');
      return newCart;
    });
  };

  const clearCart = () => {
    console.log('🧹 Clearing cart');
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getItemQuantity = (id) => {
    const item = cartItems.find(item => item.id === id);
    return item ? item.quantity : 0;
  };

  const isInCart = (id) => {
    return cartItems.some(item => item.id === id);
  };

  const toggleCart = () => {
    setIsCartOpen(prev => !prev);
  };

  const openCart = () => {
    setIsCartOpen(true);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  // Calculate cart summary
  const cartSummary = {
    itemsCount: getCartItemsCount(),
    total: getCartTotal(),
    shipping: getCartTotal() > 50 ? 0 : 9.99,
    tax: getCartTotal() * 0.08,
    get finalTotal() {
      return this.total + this.shipping + this.tax;
    }
  };

  return (
    <CartContext.Provider value={{
      // State
      cartItems,
      isCartOpen,
      isLoading,
      
      // Actions
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleCart,
      openCart,
      closeCart,
      
      // Getters
      getCartTotal,
      getCartItemsCount,
      getItemQuantity,
      isInCart,
      
      // Summary
      cartSummary,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}