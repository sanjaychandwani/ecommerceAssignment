import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { fetchAllProducts, fetchCategories, fetchProductsByCategory } from '../services/api'
import type { Product } from '../services/api'
import ProductCard from '../components/ProductCard'

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [sort, setSort] = useState<string>('none')

  // Load categories on mount
  useEffect(() => {
    const loadCategories = async () => {
      setLoading(true)
      try {
        const data = await fetchCategories()
        setCategories(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    loadCategories()
  }, [])

  // Load products when category changes
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true)
      try {
        let data
        if (selectedCategory) {
          data = await fetchProductsByCategory(selectedCategory)
        } else {
          data = await fetchAllProducts()
        }
        setProducts(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [selectedCategory])

  // Sort products
  const getSortedProducts = () => {
    const sorted = [...products]
    if (sort === 'price_asc') {
      sorted.sort((a, b) => a.price - b.price)
    } else if (sort === 'price_desc') {
      sorted.sort((a, b) => b.price - a.price)
    }
    return sorted
  }

  const displayedProducts = getSortedProducts()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-5 pb-32 max-w-6xl mx-auto"
    >
      <h1 className="mb-6 text-gray-900 text-3xl font-bold">Shop</h1>
      <div className="mb-5 flex gap-4 flex-wrap items-center">
        <div>
          <label className="mr-2 font-medium text-gray-700">Category:</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 text-sm cursor-pointer"
          >
            <option value="">All</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mr-2 font-medium text-gray-700">Sort:</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 text-sm cursor-pointer"
          >
            <option value="none">None</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8 text-gray-500">Loading...</div>
      ) : (
        <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {displayedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </motion.div>
  )
}

export default Home
