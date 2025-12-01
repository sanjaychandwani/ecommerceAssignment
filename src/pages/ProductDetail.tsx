import React, { useContext, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState<any>(null)
  const { addItem } = useContext(CartContext)

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
  }, [id])

  if (!product) {
    return <div className="p-5">Loading...</div>
  }

  return (
    <div className="p-5 max-w-6xl mx-auto">
      <div className="flex gap-8 flex-wrap">
        <div>
          <img
            src={product.image}
            alt={product.title}
            className="w-80 h-80 object-contain"
          />
        </div>
        <div className="flex-1 max-w-2xl">
          <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <div className="text-xl font-bold text-blue-600 mb-4">
            ${product.price}
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => addItem(product)}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              Add to Cart
            </button>
            <Link
              to="/"
              className="bg-gray-200 text-gray-800 px-6 py-2 rounded hover:bg-gray-300"
            >
              Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
