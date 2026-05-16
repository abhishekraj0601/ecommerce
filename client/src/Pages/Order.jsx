import React from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios';
import { useState, useEffect, useContext } from 'react';
import OrderItem from '../components/Product/OrderItem';
import { AuthContext } from '../context/AuthContext';
import Accordion from 'react-bootstrap/Accordion';

function Order() {
  const API_URL = import.meta.env.VITE_API_URL
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null);
  const { currentUser } = useContext(AuthContext);
  const [TotalOrder, setTotalOrder] = useState(0);
  const [delivered, setDelivered] = useState(0);
  const [shipped, setShipped] = useState(0);
  const [Cancelled, setCancelled] = useState(0);
  const [filter, setFilter] = useState("all");

  const fatchOrders = async () => {
    try {
      const res = await axios.get(`${API_URL}/orders`, { withCredentials: true });
      setOrders(res.data.orders);
    } catch (err) {
      console.log(err);
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fatchOrders();
  }, []);
  useEffect(() => {
    if (orders.length > 0) {
      setTotalOrder(orders.length);
      setDelivered(orders.filter(order => order.status === "delivered").length);
      setShipped(orders.filter(order => order.status === "shipped").length);
      setCancelled(orders.filter(order => order.status === "cancelled").length);
    }
  }, [orders])
  
  const filterOrders = () => {
    if (filter === "all") {
      return orders;
    } else {
      return orders.filter(order => order.status === filter);
    }
  }

  const actiontaken = (id, newStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order._id === id ? { ...order, status: newStatus } : order
      )
    );
  }


  return (
    <>
      <main class="container ">
        <div className="cart-header">
          <h1 className="fw-bold mb-0">Your Orders</h1>
        </div>

        {/* <!-- Stats --> */}
        <div class="stats-row" id="statsContainer">
          <div class="stat-card border-primary text-primary"><div class="stat-value">{TotalOrder}</div><div class="stat-label">Total Orders</div></div>
          <div class="stat-card border-success text-success "><div class="stat-value">{delivered}</div><div class="stat-label">Delivered</div></div>
          <div class="stat-card border-warning text-warning"><div class="stat-value">{shipped}</div><div class="stat-label">Shipped</div></div>
          <div class="stat-card border-danger text-danger"><div class="stat-value">{Cancelled}</div><div class="stat-label">Cancelled</div></div>

        </div>

        {isLoading && !error &&
          <div className='text-center'>
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p>Loading orders...</p>
          </div>
        }

        {error && !isLoading &&
          <div className='alert alert-danger' role='alert'>{error.message}</div>}

        {!isLoading && !error && orders.length === 0 &&
          <div className="cart-empty text-center py-5">
            <i className="bi bi-emoji-frown d-block display-1 text-muted mb-4"></i>
            <h3 className="fw-bold mb-2">No orders found</h3>
            <p className="text-muted mb-4">We couldn't find any orders.</p>

          </div>
        }

        {!isLoading && !error && orders.length > 0 &&
          <>

            <div class="d-flex flex-wrap gap-2 mb-3">
              <button class={`btn btn-outline-primary ${filter === "all" ? "active" : ""}`} onClick={() => { setFilter("all") }}>All Orders</button>
              {orders.some((order) => order.status === "pending") && <button class={`btn btn-outline-secondary ${filter === "pending" ? "active" : ""}`} onClick={() => { setFilter("pending") }}>Pending</button>}
              {orders.some((order) => order.status === "confirmed") && <button class={`btn btn-outline-info ${filter === "confirmed" ? "active" : ""}`} onClick={() => { setFilter("confirmed") }}>Confirmed</button>}
              {orders.some((order) => order.status === "shipped") && <button class={`btn btn-outline-warning ${filter === "shipped" ? "active" : ""}`} onClick={() => { setFilter("shipped") }}>Shipped</button>}
              {orders.some((order) => order.status === "returned") && <button class={`btn btn-outline-info ${filter === "returned" ? "active" : ""}`} onClick={() => { setFilter("returned") }}>Returned</button>}
              {orders.some((order) => order.status === "delivered") && <button class={`btn btn-outline-success ${filter === "delivered" ? "active" : ""}`} onClick={() => { setFilter("delivered") }}>Delivered</button>}
              {orders.some((order) => order.status === "cancelled") && <button class={`btn btn-outline-danger ${filter === "cancelled" ? "active" : ""}`} onClick={() => { setFilter("cancelled") }}>Cancelled</button>}
              {orders.some((order) => order.status === "refunded") && <button class={`btn btn-outline-dark ${filter === "refunded" ? "active" : ""}`} onClick={() => { setFilter("refunded") }}>Refunded</button>}
            </div>

            {/* <!-- Accordion Container --> */}
            <div class="accordion" id="ordersAccordion">
              <Accordion >
                {filterOrders().map((order) => (
                  <OrderItem key={order._id} order={order} actiontaken={actiontaken} />
                ))}
              </Accordion>
            </div>
          </>
        }










      </main>

    </>
  )
}

export default Order