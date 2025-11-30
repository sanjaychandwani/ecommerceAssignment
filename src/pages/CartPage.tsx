import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { motion, AnimatePresence } from 'framer-motion'

const CartPage: React.FC = () => {
  const { items, removeItem, total } = useContext(CartContext)
  return (
    <div className="px-5 pb-32 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Shopping Cart</h1>
      {items.length === 0 ? (
        <div className="text-center py-10 text-gray-400">Your cart is empty.</div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {items.map((it) => (
              <motion.div
                key={it.product.id}
                initial={{ opacity: 0, y: 1.5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                layout
                className="flex gap-4 items-center border border-gray-200 p-4 rounded-lg bg-gray-50"
              >
                <img src={it.product.image} alt={it.product.title} className="w-24 h-24 object-contain rounded-lg" />
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 mb-1">{it.product.title}</div>
                  <div className="text-gray-600 text-sm">${it.product.price.toFixed(2)} × {it.quantity} = <strong>${(it.product.price * it.quantity).toFixed(2)}</strong></div>
                </div>
                <div>
                  <button onClick={() => removeItem(it.product.id)} className="px-3.5 py-2 text-sm font-semibold bg-red-600 text-white border-none rounded-lg cursor-pointer hover:bg-red-700 transition-colors">
                    Remove
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="text-right text-xl font-bold text-blue-600 pt-4 border-t-2 border-gray-200">Total: ${total.toFixed(2)}</div>
        </div>
      )}
    </div>
  )
}

export default CartPage
