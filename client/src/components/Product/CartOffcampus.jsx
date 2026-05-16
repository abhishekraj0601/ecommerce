import React, { useContext } from 'react'
import { Offcanvas } from 'react-bootstrap';
import { AuthContext } from '../../context/AuthContext.jsx';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL

function CartOffcampus({ show, handleClose }) {
  const { currentUser } = useContext(AuthContext);
const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    if (currentUser) {
      setCartItems(currentUser.cart);
    }
  }, [show]);

  const shipping = 0;
  const total = cartItems.reduce((acc, item) =>
    acc + ((item.product?.price?.price || 0) * (item.quantity || 1)), 0
  );
  const subtotal = cartItems.reduce((acc, item) =>
    acc + ((item.product?.price?.price || 0) * (item.quantity || 1)), 0
  );

  return (
    <Offcanvas show={show} onHide={handleClose} placement="end">
      <Offcanvas.Header closeButton className='border-bottom'>
        <Offcanvas.Title className="fw-bold">Your Cart ({cartItems.length})</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className="d-flex flex-column p-0">
        <div className="flex-grow-1 overflow-auto">
          {cartItems.length > 0 ? (
            <div className="cart-items">
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="d-grid align-items-center p-3 border-bottom gap-3"
                  style={{ gridTemplateColumns: '80px 1fr' }}
                >
                  <img
                    src={`${API_URL}/images/${item.product?.images?.[0]}` || "https://placehold.co/80x80"}
                    className="img-fluid rounded shadow-sm"
                    alt={item.product?.name}
                  />
                  <div className="cart-item-info">
                    <h6 className="fw-bold mb-1 text-truncate" style={{ maxWidth: '180px' }}>{item.product.name}</h6>
                    <div className=" d-flex align-items-center justify-content-between  small"> <small className="text-muted "><b>Color :</b> {item.color}</small> <strong className="text-primary me-2">{item.product?.price?.price?.toFixed(2)}</strong> </div>
                    <div className="d-flex align-items-center gap-2 mt-2">
                      <button className="btn btn-sm btn-outline-secondary py-0 px-2" style={{ borderRadius: '4px' }}>−</button>
                      <span className="small fw-bold">{item.quantity}</span>
                      <button className="btn btn-sm btn-outline-secondary py-0 px-2" style={{ borderRadius: '4px' }}>+</button>
                      <button className="btn btn-sm btn-link text-danger ms-auto p-0"><i className="bi bi-trash"></i></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted py-5">
              <i className="bi bi-bag fs-1 mb-3 d-block"></i>
              Your cart is empty
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div class="cart-footer">
            <div class="cart-total">
              <span>Total:</span>
              <span id="cartTotal">${total.toFixed(2)}</span>
            </div>
            <button class="btn-checkout" id="checkoutBtn">
              Proceed to Checkout <i class="bi bi-arrow-right ms-2" ></i>
            </button>
            <small class="text-muted d-block text-center mt-3">
              <i class="bi bi-shield-check me-1"></i> Secure checkout • Free returns
            </small>
          </div>
        )}
        {/* <footer class="mt-5 py-4" style="background: var(--primary); color: #cbd5e1;">
    <div class="container text-center">
      <p class="mb-0 small">&copy; 2026 LuxeCarry Inc. All rights reserved.</p>
    </div>
  </footer> */}
      </Offcanvas.Body>
    </Offcanvas>
  )
}

export default CartOffcampus