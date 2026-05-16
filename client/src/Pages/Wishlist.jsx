import React from 'react'
import { Link } from 'react-router-dom'
import { useState, useContext, useEffect } from 'react'
import axios from 'axios'
const API_URL = import.meta.env.VITE_API_URL
import ProductCard from '../components/Product/ProductCard'

function Wishlist() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null);


  const fetchWishlist = async () => {
    axios.get(`${API_URL}/wishlist`, { withCredentials: true })
      .then(response => {
        setProducts(response.data.wishlist);
      })
      .catch(error => {
        console.log(error);
        setError(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }
  useEffect(() => {
    fetchWishlist();
  }, []);

  const actionTaken = (id) => {
    setProducts(prev => prev.filter(item => item._id !== id));
  }

  return (
    <main className="container ">
      <div className="cart-header">
        <h1 className="fw-bold mb-0">Your WishList</h1>
        <span className="text-muted">{products.length} items</span>
      </div>
      {isLoading && !error && <div className="text-center py-5"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div><p>Loading</p></div>}
      {error && <div className="alert alert-danger">{error.message}</div>}

      {!isLoading && !error && products.length === 0 &&
        <div className="cart-empty text-center py-5">
          <i className="bi bi-cart-x d-block display-1 text-muted mb-4"></i>
          <h3 className="fw-bold mb-2">Your Wishlist is empty</h3>
          <p className="text-muted mb-4">Looks like you haven't added anything yet.</p>

        </div>
      }
      {products.length > 0 &&


        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3 g-md-4" id="wishlistGrid">
          {products.map(product => (
            <ProductCard key={product._id} product={product} actionTaken={actionTaken} />
          ))}
        </div>
      }

    </main>
  )
}

export default Wishlist