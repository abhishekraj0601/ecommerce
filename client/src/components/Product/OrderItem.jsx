import React from 'react'
import Accordion from 'react-bootstrap/Accordion';
import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext.jsx';
import { Link } from 'react-router-dom';
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL
import { toast } from 'react-toastify';
import RatingModel from './RatingModel.jsx';



function OrderItem({ order, actiontaken }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isCancelled, setIsCancelled] = useState(false);
  const [orderStatus, setOrderStatus] = useState(order.status);
  
  const [showRating, setShowRating] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const handleRatingClose = () => setShowRating(false);
  const handleRateProduct = (product) => { setSelectedProduct(product); setShowRating(true); };

  useEffect(() => {
    setItems(order.products);
  }, [order]);

  const shippingMethod = () => {
    if (Number(order.shippingMethod) === 49) {
      return 'Fast Delivery'
    } else if (Number(order.shippingMethod) === 99) {
      return 'Overnight Delivery'
    } else {
      return 'Standard Delivery'
    }
  }
  useEffect(() => {
    if (order.status === 'cancelled') {
      setIsCancelled(true);
    } else {
      setIsCancelled(false);
    }
  }, [order]);

  const updatedAt = new Date(order.updatedAt).toLocaleString();
  const createdAt = new Date(order.createdAt).toLocaleDateString();

  const handleCancleOrder = () => {
    if (!confirm('Are you sure you want to cancel this order?')) return;
    setLoading(true);
    setError(null);
    axios.put(`${API_URL}/orders/${order._id}/cancel`, {}, { withCredentials: true })
      .then(response => {
        toast.success(response.data.message);
        setIsCancelled(true);
        actiontaken(order._id, 'cancelled');
      })
      .catch(error => {
        console.log(error);
        setError(error.response?.data?.message || error.response?.data?.error || "Something went wrong");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  const handleReorder = () => {
    toast.info('Reorder is not available');
  }
const timelineDate = () => {
  if (order.status === 'cancelled') {
    return new Date(order.orderTimeLine.cancelled).toLocaleDateString();
  } else if (order.status === 'delivered') {
    return new Date(order.orderTimeLine.delivered).toLocaleDateString();
  } else if(order.status === 'shipped') {
    return new Date(order.orderTimeLine.shipped).toLocaleDateString();
  } else if(order.status === 'confirmed') {
    return new Date(order.orderTimeLine.confirmed).toLocaleDateString();
  } else {
    return new Date(order.orderTimeLine.pending).toLocaleDateString();
  }
}

const returnAvailabe = items.filter((item) => item.product.return);

return (

    <Accordion.Item eventKey={order._id}>
      <Accordion.Header >
        <div class="d-flex flex-wrap justify-content-between align-items-center w-100 me-2 gap-2">
          <div class="d-flex flex-column flex-sm-row align-items-sm-center gap-sm-3 gap-1">
            <span class="fw-bold"># {order.orderId}</span>
            <span class="text-muted small">{createdAt}</span>
          </div>
          <div class="d-flex align-items-center gap-2">
            <span class={`status-badge bg-${order.status}`}>{order.status}</span>
            <span class="fw-bold text-accent" >Rs {order.totalAmount}</span>
          </div>
        </div>
      </Accordion.Header>
      <Accordion.Body>
        <div class="detail-grid">
          <div class="detail-card">
            <h5 class="detail-title"><i class="bi bi-box-seam text-primary"></i> Order Items</h5>
            {items.map((item) => (
              <div class="order-item">
                <div class="item-img"> <img src={`${API_URL}/images/${item.product.images[0]}`} class="item-img" alt={item.product.name} /></div>
                <div class="flex-grow-1">
                  <div class="fw-medium "><Link to={`/product/${item.product._id}`} className='text-dark'>{item.product.name}</Link></div>
                  <div className='d-flex gap-3 flex-wrap justify-content-between align-items-center'>
                    <div class="d-flex gap-2">
                      <div class="text-muted small"><strong >Color :</strong> {item.color}</div>
                      {order.status === 'delivered' && (
                        <button className="btn btn-link btn-sm p-0 text-success text-decoration-none" onClick={() => handleRateProduct(item.product)}><i className='bi bi-star'></i> Rate this item</button>
                      )}
                    </div>
                    <span>{item.product.price.price} x {item.quantity} = Rs <strong> {item.product.price.price * item.quantity}</strong> </span>
                  </div>
                </div>
              </div>
            ))}
            {Number(order.shippingMethod) > 0 &&
              <div className='d-flex mt-2'>
                <div class="text-muted small"><strong>Delivary Charges :</strong></div>
                <div class="fw-bold ms-auto">Rs {order.shippingMethod}</div>
              </div>
            }
            <div class="d-flex justify-content-between mt-3 pt-3 border-top">
              <div class="text-muted small"><strong>Payment :</strong> {order.paymentMethod} </div>
              <div class="fw-bold">Total: Rs {order.totalAmount}</div>
            </div>
          </div>
          <div class="d-flex flex-column gap-3">
            <div class="detail-card">
              <h5 class="detail-title"><i class="bi bi-geo-alt text-primary"></i> Shipping Details</h5>

              <div class="info-row mt-2 pt-2 border-top"><span>Address</span><span class="text-end" > {order.shippingAddress.fullName} {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state}, {order.shippingAddress.zipCode}</span></div>
              <div class="info-row"><span>contact</span><span class="text-end" > {order.shippingAddress.contact}</span></div>
              <div class="info-row"><span>Delivery Type </span><span class="text-success fw-medium">{shippingMethod()}</span></div>
              {order.status !== 'delivered' && <div class="info-row"><span>Updated on</span><span class=" fw-medium">{timelineDate()}</span></div>
}
              {order.status === 'delivered' && <div class="info-row"><span>Delivered</span><span class="text-success fw-medium">{ new Date(order.orderTimeLine.delivered).toLocaleDateString()}</span></div>}
            </div>
            <div class="detail-card d-flex flex-wrap gap-2 justify-content-between">
              {!isCancelled && orderStatus !== 'delivered' && <button class={`btn btn-outline-danger flex-fill `} onClick={handleCancleOrder} disabled={isCancelled}><i class="bi bi-x "></i> {isCancelled ? 'Cancelled' : 'Cancel Order'}</button>
              }
              {order.status === 'delivered' && returnAvailabe && <button class=" btn btn-outline-warning flex-fill"  ><i class="bi bi-arrow-counterclockwise"></i> return</button>}
              {order.status === 'delivered' && <button class=" btn btn-outline-secondary flex-fill" ><i class="bi bi-file-earmark-pdf"></i> Invoice</button>}
              <button class=" btn btn-outline-primary flex-fill" onClick={handleReorder} ><i class="bi bi-arrow-clockwise"></i> Reorder</button>

            </div>
          </div>
        </div>
        <RatingModel show={showRating} handleClose={handleRatingClose} product={selectedProduct} />
      </Accordion.Body>
    </Accordion.Item>


  )
}

export default OrderItem