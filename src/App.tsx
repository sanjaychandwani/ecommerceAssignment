import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import CartPage from './pages/CartPage'
import Footer from './components/Footer'
import { CartProvider, CartContext } from './context/CartContext'
import './App.css'
import { ShoppingCart } from 'lucide-react'
import { useContext } from 'react'

const Header = () => {
  const { count } = useContext(CartContext)
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="px-5 py-3.5 flex justify-between items-center">
        <div className="font-bold text-lg text-blue-600">🛍️ MyStore</div>
        <nav className="flex gap-5 items-center">
          <Link to="/" className="text-gray-700 font-medium hover:text-blue-600 transition-colors">Home</Link>
          <Link to="/cart" className="relative text-gray-700 hover:text-blue-600 transition-colors">
            <ShoppingCart className="w-6 h-6" />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  )
}

const App: React.FC = () => {
  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen bg-white">
        <Header />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id/details" element={<ProductDetail />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
