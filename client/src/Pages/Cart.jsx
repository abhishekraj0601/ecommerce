import { useEffect, useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { AuthContext } from '../context/AuthContext.jsx';
const API_URL = import.meta.env.VITE_API_URL
import { toast } from 'react-toastify';
import CartButton from '../components/Product/CartButton.jsx';


function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { currentUser, updateUser, isLoading: authLoading } = useContext(AuthContext)

  const fetchCart = async () => {
    if (!currentUser) {
      navigate('/login', { state: { from: '/cart' } });
      return;
    }
    axios.get(`${API_URL}/cart`, { withCredentials: true })
      .then(response => {
        setCartItems(response.data.cart);
      })
      .catch(error => {
        console.log(error);
        setError(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }
  console.log(cartItems);

  useEffect(() => {
    fetchCart();
  }, []);

  const handleQuantityChange = (id, newQty) => {
    setCartItems(prev => prev.map(item => {
      if (item._id === id) {
        const qty = Math.max(1, parseInt(newQty) || 1);
        return { ...item, quantity: qty };
      }
      return item;
    }));
  };

  const handleRemove = (id) => {
    axios.delete(`${API_URL}/product/cart-remove/${id}`, { withCredentials: true })
      .then(response => {
        toast.success(response.data.message);
        updateUser(response.data.user);
      })
      .catch(error => {
        console.log(error);
        toast.error(error.response?.data?.message || error.response?.data?.error || "Something went wrong");
      })
      .finally(() => {
        setIsLoading(false);
      })
    setCartItems(prev => prev.filter(item => item._id !== id));
  };

  const handleClearCart = () => {
    axios.delete(`${API_URL}/product/cart-clear`, { withCredentials: true })
      .then(response => {
        toast.success(response.data.message);
        updateUser(response.data.user);
        setCartItems([]);
      })
      .catch(error => {
        console.log(error);
        toast.error(error.response?.data?.message || error.response?.data?.error || "Something went wrong");
      })
  };

  const handleCheckout = () => {
    if (authLoading) return;
    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    if (!currentUser) {
      toast.info("Please login to proceed to checkout");
      navigate('/login', { state: { from: '/cart' } });
      return;
    }

    navigate('/checkout', {
      state: {
        items: cartItems,
        summary: { subtotal, shipping, total }
      }
    });
  }


  const subtotal = cartItems.reduce((acc, item) => acc + ((item.product.price.price || 0) * (item.quantity || 1)), 0);
  const shipping = subtotal < 500 ? 50 : 0;
  const total = subtotal + shipping;

  return (
    <main className="container ">
      <div className="cart-header">
        <h1 className="fw-bold mb-0">Your Cart</h1>
        <span className="text-muted">{cartItems.length} items</span>
      </div>
      {isLoading && !error &&
        <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading...</p>
        </div>
      }
      {error && <div className="alert alert-danger mt-3">{error.message}</div>}

      {cartItems.length === 0 && !isLoading && !error &&
        <div className="cart-empty text-center py-5">
          <i className="bi bi-cart-x d-block display-1 text-muted mb-4"></i>
          <h3 className="fw-bold mb-2">Your cart is empty</h3>
          <p className="text-muted mb-4">Looks like you haven't added anything yet.</p>

        </div>
      }
      {cartItems.length > 0 && !isLoading && !error && (
        <div className="cart-grid">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item._id} className="cart-item">
                <img src={`${API_URL}/images/${item?.product.images?.[0]}` || "https://placehold.co/180x180/e2e8f0/1e293b?text=Product"} className="cart-item-img" alt={item.name} loading="lazy" />
                <div>
                  <Link to={`/product/${item.product._id}`} className="text-decoration-none">
                    <div className="item-details">
                      <h4>{item.product.name}</h4>
                      <div className="item-meta">
                        Color: {typeof item.color === 'object' ? (item.color.name || 'Default') : (item.color || 'Default')}
                      </div>
                    </div>
                  </Link>
                  <div className="d-flex flex-wrap align-items-center gap-3 mb-2">
                    <span className="fw-medium">Qty:</span>
                    <div className="qty-control d-flex align-items-center border rounded-pill px-2 py-1 bg-light">
                      <button
                        className="btn btn-sm btn-link text-dark text-decoration-none px-3"
                        onClick={() => handleQuantityChange(item._id, (item.quantity || 1) - 1)}
                      >−</button>
                      <span className="px-3 fw-bold">{item.quantity || 1}</span>
                      <button
                        className="btn btn-sm btn-link text-dark text-decoration-none px-3"
                        onClick={() => {
                          if (item.product.inventry.quantity < (item.quantity || 1) + 1) return toast.error("Out of stock");
                          handleQuantityChange(item._id, (item.quantity || 1) + 1)
                        }}
                      >+</button>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between">
                    <div className="d-flex flex-wrap align-items-center gap-3">
                      <span className="fw-medium">Price:</span>
                      <span className="fw-bold">${(item.product?.price?.price || 0).toFixed(2)}</span>
                    </div>
                    <button className="btn-remove text-danger" onClick={() => handleRemove(item._id)}><i className="bi bi-trash"></i> Remove</button>
                  </div>
                </div>
              </div>
            ))}


            <div className="d-flex justify-content-between mt-3">
              <Link to="/shop" className="btn-continue text-decoration-none"><i className="bi bi-arrow-left me-2"></i>Continue Shopping</Link>
              <button className="btn-continue text-danger border-0 bg-transparent" onClick={handleClearCart}><i className="bi bi-x-circle me-1"></i>Clear Cart</button>
            </div>
          </div>

          {/* 🔹 Right: Order Summary */}
          <aside className="cart-summary">
            <div className="summary-card">
              <h3 className="summary-title">Order Summary</h3>

              <div className="summary-row"><span>Subtotal</span><span>{subtotal.toFixed(2)}</span></div>
              <div className="summary-row"><span>Shipping</span><span className="text-success fw-medium">{shipping === 0 ? "Free" : `${shipping.toFixed(2)}`}</span></div>

              <div className="summary-total"><span>Total</span><span>{total.toFixed(2)}</span></div>

              <div className="coupon-box">
                <input type="text" className="coupon-input" placeholder="Discount code" />
                <button className="btn-apply">Apply</button>
              </div>


              <button className="btn-checkout text-center text-decoration-none d-block" onClick={handleCheckout}>
                <i className="bi bi-lock-fill"></i> Proceed to Checkout
              </button>

              <div className="trust-row">
                <span className="trust-item"><i className="bi bi-shield-check text-success"></i> SSL Secured</span>

              </div>
            </div>
          </aside>
        </div>
      )}


    </main>
  )
}

export default Cart