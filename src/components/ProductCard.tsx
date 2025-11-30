import React from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../services/api'
import { motion } from 'framer-motion'

type Props = { product: Product }

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <motion.div layout whileHover={{ scale: 1.03 }} className="border border-gray-200 p-3.5 rounded-xl flex flex-col justify-between bg-gray-50 shadow-sm hover:shadow-md transition-all">
      <Link to={`/product/${product.id}/details`} state={{ product }} className="no-underline text-inherit">
        <img src={product.image} alt={product.title} className="h-36 object-contain mb-2.5" />
        <div className="text-sm font-semibold text-gray-900">{product.title}</div>
        <div className="text-gray-500 text-sm mt-2">${product.price.toFixed(2)}</div>
      </Link>
    </motion.div>
  )
}

export default React.memo(ProductCard)
