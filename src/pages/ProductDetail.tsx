import React, { useContext } from 'react'
import type { Product } from '../services/api'
import { CartContext } from '../context/CartContext'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const ProductDetail: React.FC = () => {
  const location = useLocation()
  const state = (location.state as any) || {}
  const product: Product | undefined = state.product
  const { addItem } = useContext(CartContext)

  if (!product) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="px-5 pb-32 max-w-6xl mx-auto"
      >
        <h2 className="text-red-600 font-bold text-xl mb-2">Product not available</h2>
        <p className="text-gray-600 mb-4 text-sm">
          Please go back to the home page and select a product.
        </p>
        <Link to="/" className="text-blue-600 font-medium hover:text-blue-700">
          ← Back to Home
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 2 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="px-5 pb-32 flex gap-7 flex-wrap max-w-6xl mx-auto"
    >
      <div>
        <img
          src={product.image}
          alt={product.title}
          className="w-80 h-80 object-contain rounded-xl"
        />
      </div>
      <div className="max-w-2xl flex-1 min-w-80">
        <h1 className="text-3xl font-bold text-gray-900 mb-3 m-0">{product.title}</h1>
        <p className="text-gray-600 leading-relaxed mb-4 text-base">{product.description}</p>
        <div className="text-2xl font-bold mb-5 text-blue-600">
          ${product.price.toFixed(2)}
        </div>
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => addItem(product)}
            className="px-6 py-3 text-base font-semibold bg-blue-600 text-white border-none rounded-lg cursor-pointer hover:bg-blue-700 transition-colors"
          >
            + Add to Cart
          </button>
          <Link
            to="/"
            className="px-6 py-3 text-base font-semibold bg-gray-200 text-gray-800 no-underline rounded-lg inline-block hover:bg-gray-300 transition-colors"
          >
            ← Back
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductDetail
