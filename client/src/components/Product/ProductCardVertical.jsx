import React from 'react'
import { Link } from 'react-router-dom'
import CartButton from './CartButton';
const API_URL = import.meta.env.VITE_API_URL

function ProductCardVertical({ product }) {
  if (!product) return null;
  
  const averageRating = product.reviews?.length > 0 
    ? (product.reviews.reduce((acc, review) => acc + (review.rating || 0), 0) / product.reviews.length).toFixed(1)
    : "0.0";
  const avg = Number(averageRating);

  return (
    <div className="col-12 col-md-6 col-lg-4">
        <div className="top-product-card">
          <img src={`${API_URL}/images/${product.images?.[0]}` || "https://placehold.co/150x150"} className="top-product-img" alt={product.name} />
          <div className="top-product-info">
            <Link to={`/product/${product._id}`} className="text-decoration-none">
              <h5 className="top-product-title text-dark">{product.name}</h5>
              {product.reviews?.length > 0 && (
                <div className="text-warning mb-1 small">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <i key={num} className={`bi ${
                      avg >= num 
                        ? 'bi-star-fill' 
                        : avg >= num - 0.5 
                          ? 'bi-star-half' 
                          : 'bi-star'
                    }`}></i>
                  ))}
                  <span className="text-muted small ms-1">({averageRating})</span>
                </div>
              )}
            </Link>

            <div className="d-flex justify-content-between align-items-center mt-2">
              <span className="top-product-price">${product.price?.price}</span>
              <CartButton productId={product._id} data={{ quantity: 1 }} />
            </div>
          </div>

        </div>
    </div>
  )
}

export default ProductCardVertical