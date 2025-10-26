// export async function getProducts() {
//   const res = await fetch('https://fakestoreapi.com/products')
//   if (!res.ok) throw new Error('Failed to fetch products')
//   return res.json()
// }

// export async function getProductById(id) {
//   const res = await fetch(`https://fakestoreapi.com/products/${id}`)
//   if (!res.ok) throw new Error('Failed to fetch product')
//   return res.json()
// }


// src/api/products.js

// Base API URL
const API_BASE = 'https://fakestoreapi.com';

// Get all products
export const getProducts = async () => {
  try {
    const response = await fetch(`${API_BASE}/products`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return await response.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

// Get single product by ID
export const getProduct = async (id) => {
  try {
    const response = await fetch(`${API_BASE}/products/${id}`);
    if (!response.ok) throw new Error('Failed to fetch product');
    return await response.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};

// Get products by category
export const getProductsByCategory = async (category) => {
  try {
    const response = await fetch(`${API_BASE}/products/category/${category}`);
    if (!response.ok) throw new Error('Failed to fetch products by category');
    return await response.json();
  } catch (error) {
    console.error('Error fetching products by category:', error);
    throw error;
  }
};

// Get all categories
export const getCategories = async () => {
  try {
    const response = await fetch(`${API_BASE}/products/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return await response.json();
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};