/* eslint-disable no-unused-vars */
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPopup({ isOpen, onClose }) {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, getCartCount } = useCart();

  const totalPrice = getTotalPrice();
  const taxAmount = totalPrice * 0.18;
  const finalTotal = totalPrice + taxAmount;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop - REMOVED BLACK OVERLAY */}
          {/* No backdrop div here anymore */}

          {/* Cart Popup */}
          <motion.div
            className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-secondary text-white p-6 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ShoppingCart size={24} />
                <h2 className="text-xl font-bold">My Cart ({getCartCount()})</h2>
              </div>
              <button
                onClick={onClose}
                className="hover:bg-white/20 p-1 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingCart size={48} className="text-gray-300 mb-4" />
                  <p className="text-gray-600 font-semibold">Your cart is empty</p>
                  <p className="text-gray-400 text-sm">Add programs to get started</p>
                </div>
              ) : (
                cartItems.map((item) => {
                  const itemPrice = parseFloat(
                    item.price.replace('₹', '').replace(',', '')
                  );
                  const itemTotal = itemPrice * item.quantity;

                  return (
                    <motion.div
                      key={item.id}
                      className="bg-light rounded-lg p-4 border border-gray-200 relative"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      {/* Delete Button - TOP RIGHT CORNER */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="absolute top-3 right-3 bg-red-500 text-red p-2 rounded-lg hover:bg-red-600 transition-colors cursor-pointer"
                        title="Delete item"
                      >
                        <Trash2 size={16} />
                      </button>

                      {/* Product Info */}
                      <div className="mb-3 pr-10">
                        <h3 className="font-bold text-dark text-sm mb-1">{item.title}</h3>
                        <p className="text-primary font-bold">₹{itemPrice.toLocaleString()}</p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-300">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-gray-100 transition-colors"
                          >
                            <Minus size={16} className="text-dark" />
                          </button>
                          <span className="px-3 text-sm font-bold text-dark">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-gray-100 transition-colors"
                          >
                            <Plus size={16} className="text-dark" />
                          </button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="flex justify-between items-center pt-3 border-t border-gray-300 mt-3">
                        <span className="text-xs text-gray-600 font-semibold">SUBTOTAL</span>
                        <span className="font-bold text-dark">₹{itemTotal.toLocaleString()}</span>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer - Total & Checkout */}
            {cartItems.length > 0 && (
              <div className="border-t border-gray-300 p-6 space-y-4">
                {/* Total Calculation */}
                <div className="bg-light p-4 rounded-lg space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-semibold text-sm">Subtotal</span>
                    <span className="text-dark font-bold">₹{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-semibold text-sm">Tax (18%)</span>
                    <span className="text-dark font-bold">
                      ₹{taxAmount.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                  <div className="border-t border-gray-300 pt-2 flex justify-between items-center">
                    <span className="text-dark font-bold text-sm">Total</span>
                    <span className="text-primary font-bold text-lg">
                      ₹{finalTotal.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg font-bold hover:shadow-lg transition-shadow hover:scale-105 transform">
                  Proceed to Checkout
                </button>

                {/* Continue Shopping */}
                <button
                  onClick={onClose}
                  className="w-full border-2 border-primary text-primary py-3 rounded-lg font-bold hover:bg-primary/5 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}