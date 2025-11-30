import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { motion } from 'framer-motion'

const Footer: React.FC = () => {
  const { count, total } = useContext(CartContext)
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white px-5 py-3 flex justify-between items-center text-sm font-medium shadow-lg shadow-black/10">
      <div>
        Items:{' '}
        <motion.span
          key={count}
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="font-bold"
        >
          {count}
        </motion.span>
      </div>
      <div>
        Total:{' '}
        <motion.span
          key={total}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          className="font-bold"
        >
          ${total.toFixed(2)}
        </motion.span>
      </div>
    </footer>
  )
}

export default Footer
