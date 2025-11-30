import axios from 'axios'

export type Product = {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
}

const BASE = 'https://fakestoreapi.com'

export async function fetchAllProducts(): Promise<Product[]> {
  const res = await axios.get(`${BASE}/products`)
  return res.data
}

export async function fetchProductsByCategory(category: string): Promise<Product[]> {
  const res = await axios.get(`${BASE}/products/category/${encodeURIComponent(category)}`)
  return res.data
}

export async function fetchCategories(): Promise<string[]> {
  const res = await axios.get(`${BASE}/products/categories`)
  return res.data
}
