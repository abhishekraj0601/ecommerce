import React from 'react'
import axios from 'axios';
import { useState, useEffect } from 'react';
import ProductCard from '../Product/ProductCard';
import ProductEdit from './ProductEdit';
const API_URL = import.meta.env.VITE_API_URL
import { toast } from 'react-toastify';


function ProductPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeProduct, setActiveProduct] = useState(null);
const handleClose = () => setActiveProduct(null);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API_URL}/users/all-product`, { withCredentials: true });
      setProducts(response.data);
      toast.success(response.data.message);
      setIsLoading(false);
    } catch (err) {
      setError(err.message);
    }
    finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async () => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    setIsLoading(true);
    try {
      const response = await axios.delete(`${API_URL}/product/delete/${activeProduct._id}`, { withCredentials: true });
      setProducts(products.filter(product => product._id !== activeProduct._id));
      setActiveProduct(null);
      setError(response.data.message);
      toast.success(response.data.message);
    } catch (err) {
      setError(err.message);
    }
    finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="table-responsive">
      <table className="admin-table">
        <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id} >
              <td >
                <div className="d-flex align-items-center gap-2">
                  <div className="table-img"><img src={`${API_URL}/images/${product.images[0]}`} className="img-fluid rounded" alt="" /></div>
                  <span className="fw-medium m-0" >{product.name}</span>
                </div>
              </td>
              <td >{product.category}</td>
              <td >Rs {product.price.price}</td>
              <td >{product.inventry.quantity}</td>
              <td >
                <span className={`status-badge text-white bg-${product.status === 'active' ? 'success ' : 'danger'}`}>Active</span>
              </td>
              <td className='d-flex gap-1' >
                <button className="btn-sm-lc " onClick={() => setActiveProduct(product)}>Edit</button>
                <button className="btn-sm-lc text-danger border-danger" onClick={deleteProduct}>Delete</button>
              </td>
            </tr>
          ))}



        </tbody>
      </table>
      {activeProduct && <ProductEdit show={!!activeProduct} handleClose={handleClose} product={activeProduct} />}
    </div>
  )
}

export default ProductPage