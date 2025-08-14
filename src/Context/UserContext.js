
import React, { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('users');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) {
        console.error('Invalid user in storage', e);
      }
    }
  }, []);

  const login = (userInfo) => {
    setUser(userInfo);
    localStorage.setItem('users', JSON.stringify(userInfo));
  };

  useEffect(() => {
    const getAllProduct = async () => {
      const response = await fetch('https://fakestoreapi.com/products');
      const data = await response.json();
      setProducts(data);
    };
    getAllProduct();
  }, [])

  const createProduct = async (newProduct) => {
    try {
      const res = await fetch('https://fakestoreapi.com/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct),
      });
      if (!res.ok) throw new Error(`Create failed: ${res.status}`);
      const created = await res.json();
      setProducts(prev => [...prev, created]);
      return created;
    } catch (e) {
      console.error('Create product error:', e);
      throw e;
    }
  };


  const updateProduct = async (id, updatedFields) => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields),
      });
      const updatedProduct = await res.json();

      setProducts(prev =>
        prev.map(p => (p.id === id ? updatedProduct : p))
      );
    } catch (error) {
      console.error('Update failed', error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
        method: 'DELETE',
      });
      const deletedProduct = await res.json();

      setProducts(prev =>
        prev.filter(p => p.id !== id)
      );
    } catch (error) {
      console.error('Delete failed', error);
    }
  };

  const getProductById = async (id) => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (!res.ok) throw new Error(`Product ${id} fetch failed: ${res.status}`);
      const product = await res.json();
      return product;
    } catch (error) {
      console.error('Error fetching single product:', error);
      throw error;
    }
  };

  // Fetch all categories
  const fetchCategories = async () => {
    try {
      const res = await fetch('https://fakestoreapi.com/products/categories');
      const data = await res.json();
      return data;
    } catch (err) {
      console.error('Error fetching categories:', err);
      return [];
    }
  };

  // Fetch by category
  const fetchProductsByCategory = async (category) => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/category/${category}`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error('Category fetch failed:', err);
    }
  };

  // Fetch with sort & limit
  const fetchProducts = async ({ sort = 'asc', limit = 5 }) => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products?limit=${limit}&sort=${sort}`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error('Sort/limit fetch failed:', err);
    }
  };

  return (
    <UserContext.Provider value={{
      user,
      login,
      products,
      createProduct,
      updateProduct,
      deleteProduct,
      getProductById,
      fetchCategories,
      fetchProductsByCategory,
      fetchProducts
    }}>
      {children}
    </UserContext.Provider>
  );
};
