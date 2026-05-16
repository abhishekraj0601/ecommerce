import React, { useState } from 'react'
import { Modal, Button } from 'react-bootstrap';
import CartButton from './CartButton';
import WishListButton from './WishListButton';
import { Link } from 'react-router-dom';

function QuickView({ show, handleClose, product }) {
  const API_URL = import.meta.env.VITE_API_URL
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || 'Default');

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title className="fw-bold">Product Quick View</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="row g-4">
          <div class="col-md-6">
            <img
              src={`${API_URL}/images/${product.images?.[0]}` || product.image || "https://placehold.co/400x400"}
              className="img-fluid rounded shadow-sm"
              alt={product.name}
            />
          </div>
          <div className="col-md-6">
            <Link to={`/product/${product._id}`} className="text-decoration-none">
              <h4 className="fw-bold mb-2 text-dark">{product.name}</h4>
              {/* <div className="text-warning mb-2">
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-half"></i>
                <span className="text-muted small ms-1">({product.reviews?.length || 0})</span>
              </div> */}
            </Link>

            <div className="fs-3 fw-bold text-primary mb-3">
              ${product.price?.price?.toFixed(2)}
            </div>
            <p className="text-muted mb-4">{product.description || "No description available for this product."}</p>

            {/* <div className="mb-4">
                <small className="text-muted d-block mb-2 fw-bold text-uppercase">Size</small>
                <div className="d-flex gap-2">
                  {(product.sizes || ['S', 'M', 'L', 'XL']).map(size => (
                    <button 
                      key={size}
                      className={`btn btn-sm ${selectedSize === size ? 'btn-dark' : 'btn-outline-secondary'}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div> */}

            <div className="mb-4">
              <small className="text-muted d-block mb-2 fw-bold text-uppercase">Color</small>
              <div className="d-flex gap-2">
                {(product.color || ['Default', 'Red', 'Blue', 'Green', 'Yellow']).map(color => (
                  <button
                    key={color}
                    className={`btn btn-sm ${selectedColor === color ? 'btn-dark' : 'btn-outline-secondary'}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="d-flex gap-2 align-items-center">
              <CartButton productId={product._id} data={{ quantity: 1, size: selectedSize, color: selectedColor }} />
              <WishListButton productId={product._id} />
            </div>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  )
}

export default QuickView