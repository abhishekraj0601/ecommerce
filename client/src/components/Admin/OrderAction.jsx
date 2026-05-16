import React from 'react'
import { Button, Modal } from 'react-bootstrap'
import { useState, useEffect } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
const API_URL = import.meta.env.VITE_API_URL

function OrderAction({ show, handleClose, data }) {
    const date = new Date(data.updatedAt).toLocaleString();
    const [products, setProducts] = useState([]);
    const [status, setStatus] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);


    useEffect(() => {
        setProducts(data.products);
    }, [data]);

    useEffect(() => {
        setStatus(data.status);
    }, [data]);

    const shipping = () => {
        if (Number(data.shippingMethod) === 49) {
            return 'Fast Delivery'
        } else if (Number(data.shippingMethod) === 99) {
            return 'Express Delivery'
        } else {
            return 'Standard Delivery'
        }
    }
    const handleOrderStatus = () => {
        if (!confirm('Are you sure you want to update this order status?')) return;
        setLoading(true);
        setError(null);
        axios.put(`${API_URL}/orders/${data._id}/status`, { status }, { withCredentials: true })
            .then(response => {
                toast.success(response.data.message);
                setStatus(status);
            })
            .catch(error => {
                console.log(error);
                setError(error.response?.data?.message || error.response?.data?.error || "Something went wrong");
            })
            .finally(() => {
                setLoading(false);
            });
    }

    const handleCancelOrder = () => {
        if (!confirm('Are you sure you want to cancel this order?')) return;
        setLoading(true);
        setError(null);
        axios.put(`${API_URL}/orders/${data._id}/cancel`, {}, { withCredentials: true })
            .then(response => {
                toast.success(response.data.message);
                setStatus('cancelled');
            })
            .catch(error => {
                console.log(error);
                setError(error.response?.data?.message || error.response?.data?.error || "Something went wrong");
            })
            .finally(() => {
                setLoading(false);
            });
    }
    const handlePrintInvoice = () => {
        window.print();
    }

    const changesMade = status !== data.status;



    return (
        <Modal size="lg" show={show} onHide={handleClose} scrollable>
            <Modal.Header closeButton >
                <Modal.Title id="example-modal-sizes-title-sm" className="d-flex justify-content-between align-items-center w-100 me-2">
                    <div>
                        <h5 class="modal-title text-dark" id="orderDetailsLabel">Order Details</h5>
                        <small class="text-muted">ID: <span class="order-id-badge">#{data.orderId || 'N/A'}</span></small>
                    </div>

                    {status !== 'cancelled' &&
                        <div class="d-flex align-items-center gap-2">
                            <select class={`status-select  `} id="statusUpdate" name="status" value={status} onChange={(e) => setStatus(e.target.value)}>
                                <option value="pending" disabled={data.status === 'confirmed' || data.status === 'shipped' || data.status === 'delivered'} selected={data.status === 'pending'}>Pending</option>
                                <option value="confirmed" disabled={data.status === 'shipped' || data.status === 'delivered'} selected={data.status === 'confirmed'}>Confirmed</option>
                                <option value="shipped" disabled={data.status === 'delivered'} selected={data.status === 'shipped'}>Shipped</option>
                                <option value="delivered" selected={data.status === 'delivered'}>Delivered</option>
                                {data.status === 'cancelled' &&
                                    <>
                                        <option value="refunded" selected={data.status === 'refunded'}>Refunded</option>
                                        <option value="returned" selected={data.status === 'returned'}>Returned</option>
                                    </>
                                }
                            </select>
                        </div>
                    }
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <span class={`status-pill bg-${data.status}`}>{data.status.toUpperCase()}</span>
                    <small class="text-muted">Placed: {date}</small>
                </div>

                <div class="info-grid">
                    <div class="info-card">
                        <div class="info-title"><i class="bi bi-person text-primary"></i> Customer</div>
                        <div class="info-row"><span class="info-label">Name</span><span class="info-value">{data.user.userName}</span></div>
                        <div class="info-row"><span class="info-label">Email</span><span class="info-value">{data.user.email}</span></div>
                        <div class="info-row"><span class="info-label">Phone</span><span class="info-value">{data.user.phone || "N/A"}</span></div>
                        <div class="info-row"><span class="info-label">Account</span><span class="info-value">{data.user.account || "N/A"}</span></div>
                    </div>

                    <div class="info-card">
                        <div class="info-title"><i class="bi bi-geo-alt text-primary"></i> Shipping Address</div>
                        <div class="info-row"><span class="info-label">Address</span><span class="info-value"> {data.shippingAddress.fullName} {data.shippingAddress.street}</span></div>
                        <div class="info-row"><span class="info-label"></span><span class="info-value">{data.shippingAddress.city}, {data.shippingAddress.state} {data.shippingAddress.country} {data.shippingAddress.zipCode}</span></div>
                        <div class="info-row"><span class="info-label">Method</span><span class="info-value">{shipping()}</span></div>
                        <div class="info-row"><span class="info-label">Tracking</span><span class="info-value"><a href="#" class="link-accent">{data.trackingId || "N/A"}</a></span></div>
                    </div>
                </div>

                <div class="order-items">
                    <div class="info-title mb-3"><i class="bi bi-box-seam text-primary"></i> Items ({products.length})</div>

                    {data.products.map((item) => (
                        <div class="item-row">
                            <img src={`${API_URL}/images/${item.product.images[0]}`} class="item-img" alt={item.name} />
                            <div class="item-details">
                                <div class="item-name">{item.product.name}</div>
                                <div class="item-meta">Color: {item.color}</div>
                            </div>
                            <div class="item-price">${item.price} × {item.quantity}</div>
                        </div>
                    ))}
                </div>

                <div class="info-card mb-4">
                    <div class="info-title"><i class="bi bi-receipt text-primary"></i> Order Summary</div>
                    <div class="info-row"><span class="info-label">Subtotal</span><span class="info-value">Rs {data.totalAmount - Number(data.shippingMethod || 0)}</span></div>
                    <div class="info-row"><span class="info-label">Shipping</span><span class="info-value text-success">{Number(data.shippingMethod) === 0 ? 'Free' : `Rs ${data.shippingMethod}`}</span></div>
                    <div class="info-row"><span class="info-label">Tax</span><span class="info-value">Included</span></div>
                    <div class="info-row"><span class="info-label">Discount</span><span class="info-value text-success">-$0.00</span></div>
                    <div class="info-row" >
                        <span class="info-label">Total</span><span class="info-value">Rs {data.totalAmount}</span>
                    </div>
                </div>

                <div class="info-card">
                    <div class="info-title mb-3"><i class="bi bi-clock-history text-primary"></i> Order Timeline</div>
                    <div class="tracking-timeline">
                        <div class={`timeline-step ${data.status !== 'pending' ? 'completed' : 'active'}`}>
                            <div class="timeline-dot"><i class="bi bi-check"></i></div>
                            <div class="timeline-info"><h6>Order Placed</h6><p>{data.orderTimeLine?.pending ? new Date(data.orderTimeLine.pending).toLocaleString() : "N/A"}</p></div>
                        </div>
                        {data.orderTimeLine.confirmed &&
                            <div class={`timeline-step ${['shipped', 'delivered'].includes(data.status) ? 'completed' : data.status === 'confirmed' ? 'active' : ''}`}>
                                <div class="timeline-dot">{['shipped', 'delivered'].includes(data.status) && <i class="bi bi-check"></i>}</div>
                                <div class="timeline-info"><h6>Confirmed</h6><p>{data.orderTimeLine?.confirmed ? new Date(data.orderTimeLine.confirmed).toLocaleString() : "N/A"}</p></div>
                            </div>
                        }
                        {data.orderTimeLine.shipped &&

                        <div class={`timeline-step ${data.status === 'delivered' ? 'completed' : data.status === 'shipped' ? 'active' : ''}`}>
                            <div class="timeline-dot">{data.status === 'delivered' && <i class="bi bi-check"></i>}</div>
                            <div class="timeline-info"><h6>Shipped</h6><p>{data.orderTimeLine?.shipped ? new Date(data.orderTimeLine.shipped).toLocaleString() : "N/A"}</p></div>
                        </div>}
                        {data.orderTimeLine.delivered &&
                        <div class={`timeline-step ${data.status === 'delivered' ? 'active completed' : ''}`}>
                            <div class="timeline-dot">{data.status === 'delivered' && <i class="bi bi-check"></i>}</div>
                            <div class="timeline-info"><h6>Delivered</h6><p>{data.orderTimeLine?.delivered ? new Date(data.orderTimeLine.delivered).toLocaleString() : "N/A"}</p></div>
                        </div>}
                        {(data.status === 'cancelled' || data.status === 'refunded') &&
                            <>
                                <div class={`timeline-step text-danger active ${data.status === 'cancelled' ? 'active completed ' : ''}`}>
                                    <div class="timeline-dot "><i class="bi bi-x"></i></div>
                                    <div class="timeline-info"><h6>Cancelled</h6><p>{data.orderTimeLine?.cancelled ? new Date(data.orderTimeLine.cancelled).toLocaleString() : "N/A"}</p></div>
                                </div>

                                <div class={`timeline-step ${data.status === 'refunded' ? 'active completed' : ''}`}>
                                    <div class="timeline-dot"></div>
                                    <div class="timeline-info"><h6>Refunded</h6><p>{data.status === 'refunded' ? new Date(data.orderTimeLine.refunded).toLocaleString() : "N/A"}</p></div>
                                </div>
                            </>
                        }
                    </div>
                </div>

                {data.orderNotes &&
                    <div class="notes-section">
                        <div class="notes-title"><i class="bi bi-chat-left-text me-1"></i> Admin Notes</div>
                        <p class="notes-text">Customer requested gift wrapping. Included handwritten thank-you card. UPS pickup scheduled for 4/10.</p>
                    </div>}

            </Modal.Body>
            <Modal.Footer>
                <div class="d-flex gap-2">
                    <button class="btn-light btn" disabled={loading} onClick={handlePrintInvoice}><i class="bi bi-printer me-1"></i>Print Invoice</button>
                    <button class="btn-light btn" disabled={loading} ><i class="bi bi-envelope me-1"></i>Contact Customer</button>
                </div>
                <div class="d-flex gap-2">
                    <button class="btn-danger btn" disabled={loading || status === 'cancelled' || status === 'refunded' || status === 'delivered' } onClick={handleCancelOrder}><i class="bi bi-x-circle me-1"></i>Cancel Order</button>
                    <button class="btn-primary btn " disabled={loading || !changesMade || status === 'cancelled'} onClick={handleOrderStatus}><i class="bi bi-check-lg me-1"></i>Update Status</button>
                </div>
            </Modal.Footer>
        </Modal>
    )
}

export default OrderAction