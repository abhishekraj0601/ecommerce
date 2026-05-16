import React, { useState } from 'react'
import Setting from '../components/Admin/Setting';
import ProductNew from '../components/Admin/ProductNew';
import ProductPage from '../components/Admin/ProductPage';
import axios from 'axios';
import { useEffect } from 'react';
import OrderAction from '../components/Admin/OrderAction';
import ProductEdit from '../components/Admin/ProductEdit';
const API_URL = import.meta.env.VITE_API_URL

function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [totalRevenu, setTotalRevenu] = useState(0);
  const [admin , setAdmin] = useState({})

  const handleClose = () => setSelectedOrder(null);
  const handleOpenOrder = (order) => setSelectedOrder(order);
  useEffect(() => {
    fetchOrders();
    fetchAdmin();
  }, []);
  // 
  useEffect(() => {
    let total = 0;
    orders.forEach((order) => {
      total += order.totalAmount;
    });
    setTotalRevenu(total);
  })

  const fetchAdmin = async () => {
    try {

      const res = await axios.get(`${API_URL}/users/admin`, { withCredentials: true });
      setAdmin(res.data);
    } catch (err) {
      console.log(err);
      setError(err);
    }
    finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/users/admin-orders`, { withCredentials: true });
      setOrders(res.data.orders);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const recentOrder = () => {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return orders.filter((order) => new Date(order.createdAt) > twentyFourHoursAgo);
  }

  const filteredOrders = orders.filter(order =>
    order.orderId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.user?.userName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if(error){
    return <div className='text-center py-5'>
        <div className=' alert alert-danger' role='alert'>
          {error.message}
        </div>
      </div>
  }


  return (
    <div className="admin-wrapper">

      {loading && <div className='text-center py-5'>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Loading...</p>
      </div>}


      {/* 🔹 Desktop Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand"><i className="bi bi-bag-check-fill"></i> LuxeCarry Admin</div>
        <nav className="admin-nav" role="tablist" aria-orientation="vertical">
          <button
            className={`nav-item-lc ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <i className="bi bi-grid-1x2"></i> Dashboard
          </button>
          <button
            className={`nav-item-lc ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <i className="bi bi-box-seam"></i> Products
          </button>
          <button
            className={`nav-item-lc ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <i className="bi bi-receipt"></i> Orders
          </button>
          <button
            className={`nav-item-lc ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <i className="bi bi-gear"></i> Account Settings
          </button>
        </nav>
      </aside>

      {/* 🔹 Main Content */}
      <main className="admin-main">
        {/* Mobile Header */}
        <header className="mobile-header">
          <span className="fw-bold fs-5"><i className="bi bi-bag-check-fill text-primary me-1"></i> Admin</span>
          <div className="user-pill"><span className="avatar-sm">AD</span><span className="fw-medium d-none d-sm-inline">Admin</span></div>
        </header>

        {/* Mobile Tabs */}
        <div className="mobile-tabs" role="tablist">
          <button className={`mobile-tab border-0 bg-transparent ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}><i className="bi bi-grid-1x2 me-1"></i>Dashboard</button>
          <button className={`mobile-tab border-0 bg-transparent ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}><i className="bi bi-box-seam me-1"></i>Products</button>
          <button className={`mobile-tab border-0 bg-transparent ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}><i className="bi bi-receipt me-1"></i>Orders</button>
          <button className={`mobile-tab border-0 bg-transparent ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}><i className="bi bi-gear me-1"></i>Settings</button>
        </div>

        {/* Header (Desktop) */}
        <div className="admin-header d-none d-lg-flex">
          <h1 className="fw-bold mb-0" id="pageTitle">
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Overview
          </h1>
          <div className="user-pill"><span className="avatar-sm">AD</span><div><div className="fw-medium">Admin User</div><small className="text-muted">Super Admin</small></div></div>
        </div>

        {/* 🔹 Tab Panels */}
        <div className="tab-content">

          {/* 1. Dashboard */}
          <div className={`tab-pane fade ${activeTab === 'dashboard' ? 'show active' : ''}`} id="dashboard" role="tabpanel">
            <div className="row g-3 mb-4">
              <div className="col-6 col-lg-3"><div className="stat-card border-primary text-primary"><div className="stat-icon bg-accent-light"><i className="bi bi-currency-dollar"></i></div><div className="stat-value">Rs {totalRevenu}</div><div className="stat-label">Total Revenue</div></div></div>
              <div className="col-6 col-lg-3"><div className="stat-card border-success text-success"><div className="stat-icon bg-success-light"><i className="bi bi-bag-check"></i></div><div className="stat-value">{orders.length}</div><div className="stat-label">Total Orders</div></div></div>
              <div className="col-6 col-lg-3"><div className="stat-card border-warning text-warning"><div className="stat-icon bg-warning-light"><i className="bi bi-box"></i></div><div className="stat-value">42</div><div className="stat-label">Active Products</div></div></div>
              <div className="col-6 col-lg-3"><div className="stat-card border-info text-info"><div className="stat-icon bg-info-light"><i className="bi bi-people"></i></div><div className="stat-value">856</div><div className="stat-label">Customers</div></div></div>
            </div>

            <div className="row g-4">
              <div className="col-lg-8">
                <div className="admin-card">
                  <div className="card-title">Recent Orders <button onClick={() => setActiveTab('orders')} className="btn btn-link btn-sm-lc text-decoration-none">View All</button></div>
                  <div className="table-responsive">
                    <table className="admin-table">
                      <thead><tr><th>Order</th><th>Customer</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
                      <tbody>
                        {recentOrder().map((order) => (
                          <tr key={order._id}>
                            <td data-label="Order"><strong># {order.orderId || "N/A"}</strong></td>
                            <td data-label="Customer">{order.user.userName}</td>
                            <td data-label="Amount">Rs {order.totalAmount}</td>
                            <td data-label="Status"><span className={`status-badge bg-${order.status.toLowerCase()}`}>{order.status}</span></td>
                            <td data-label="Action"><button className="btn-sm-lc" onClick={() => handleOpenOrder(order)}>Details</button></td>
                          </tr>
                        ))}

                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="admin-card">
                  <div className="card-title">Quick Actions</div>
                  <div className="d-grid gap-2">
                    <button className="btn-primary-lc w-100" onClick={() => setActiveTab('products')}><i className="bi bi-plus-lg me-2"></i>Add New Product</button>
                    <button className="btn-outline-lc w-100"><i className="bi bi-file-earmark-arrow-down me-2"></i>Export Orders</button>
                    <button className="btn-outline-lc w-100"><i className="bi bi-person-gear me-2"></i>Manage Users</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Products */}
          <div className={`tab-pane fade ${activeTab === 'products' ? 'show active' : ''}`} id="products" role="tabpanel">
            <div className="admin-card">
              <div className="card-title">
                Product Catalog
                <button className="btn-primary-lc" type="button" data-bs-toggle="collapse" data-bs-target="#addProductForm"><i className="bi bi-plus-lg me-1"></i>Add Product</button>
              </div>
            
              {/* Collapsible Create Form */}
              <div className="collapse" id="addProductForm">

                <ProductNew />

              </div>

              <ProductPage  />
            </div>
          </div>

          {/* 3. Orders */}
          <div className={`tab-pane fade ${activeTab === 'orders' ? 'show active' : ''}`} id="orders" role="tabpanel">
            <div className="admin-card">
              <div className="card-title">
                Order Management
                <div className="d-flex gap-2">
                  <input
                    type="text"
                    className="form-lc"
                    placeholder="Search order ID or customer..."
                    style={{ width: '220px' }}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button className="btn-outline-lc"><i className="bi bi-filter me-1"></i>Filter</button>
                </div>
              </div>
              <div className="table-responsive">
                <table className="admin-table">
                  <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>
                    {filteredOrders.map(order => (
                      <tr key={order._id}>
                        <td data-label="Order ID"><strong>#{order.orderId || 'N/A'}</strong></td>
                        <td data-label="Customer">{order.user?.userName}</td>
                        <td data-label="Date">{new Date(order.createdAt).toDateString()}</td>
                        <td data-label="Items">{order.products.length}</td>
                        <td data-label="Total">Rs {order.totalAmount}</td>
                        <td data-label="Status"><span className={`status-badge bg-${order.status.toLowerCase()}`}>{order.status}</span></td>
                        <td data-label="Actions"><button className="btn-sm-lc" onClick={() => handleOpenOrder(order)}>View</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>

              </div>
            </div>
          </div>

          {/* 4. Account Settings */}
          <div className={`tab-pane fade ${activeTab === 'settings' ? 'show active' : ''}`} id="settings" role="tabpanel">
            <Setting />
          </div>

        </div>
      </main>
      {selectedOrder && (
        <OrderAction show={!!selectedOrder} handleClose={handleClose} data={selectedOrder} />
      )}
    </div>
  )
}

export default Admin  