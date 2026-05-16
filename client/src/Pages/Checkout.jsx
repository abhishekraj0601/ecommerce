import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import axios from 'axios';
import { toast } from 'react-toastify';
const API_URL = import.meta.env.VITE_API_URL

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, updateUser, isLoading } = useContext(AuthContext)
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [Loading, setLoading] = useState(false)
  const [item, setItem] = useState([])
  const [data, setData] = useState({
    shippingAddress: {
      title: "",
      fullName: "",
      street: "",
      city: "",
      state: "",
      zipCode: "",
      contact: "",
      country: ""
    },
    contactInfo: {
      userName: currentUser?.userName || "",
      phone: currentUser?.phone || "",
    },
    shippingMethod: "0",
    paymentMethod: "cash",
    saveAddress: false
  })
  const [error, setError] = useState(null)
  const [availableAddress, setAvailableAddress] = useState([])
  // Safeguard: Redirect if user is not logged in or no items in state
  useEffect(() => {
    if (isLoading) return;
    if (!currentUser) {
      toast.warn("Please login to proceed to checkout");
      navigate('/login', { state: { from: location.pathname } });
    } else if (!location.state || !location.state.items) {
      toast.error("No items found for checkout");
      navigate('/cart');
    }

  }, [currentUser, location.state, navigate, location.pathname]);

  useEffect(() => {
    setAvailableAddress(currentUser.address)
  }, [currentUser])

  if (isLoading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Preparing secure checkout...</p>
      </div>
    )
  }

  if (!currentUser) return null;

  const items = location.state?.items || []
  const summary = location.state?.summary

  const subtotal = summary?.subtotal
  const shipping = summary?.shipping
  const total = (summary?.total || 0) + Number(data?.shippingMethod || 0);


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  useEffect(() => {
    setItem(items)
  }, [items])
  const handleCheckout = (e) => {
    e.preventDefault()
    setLoading(true)
    axios.post(`${API_URL}/checkout`, { data, items, total }, { withCredentials: true })
      .then(res => {
        toast.success(res.data.message);
        updateUser(res.data.user)
        navigate('/my-orders')
      })
      .catch(error => {
        console.log(error);
        toast.error(error.response?.data?.message || error.response?.data?.error || "Something went wrong");
      })
      .finally(() => {
        setLoading(false)
      })

  }

  const updateAddress = (e) => {
    const { name, value, type } = e.target;

    if (type === 'radio' && name === 'shippingAddress') {
      const selectedAddress = JSON.parse(value);
      setData((prev) => ({
        ...prev,
        shippingAddress: {
          title: selectedAddress.title || '',
          fullName: selectedAddress.fullName || '',
          street: selectedAddress.street || '',
          city: selectedAddress.city || '',
          state: selectedAddress.state || '',
          zipCode: selectedAddress.zipCode || '',
          contact: selectedAddress.contact || '',
          country: selectedAddress.country || ''

        }
      }));
      setSelectedAddressId(selectedAddress._id);
    } else {
      setData((prev) => ({ ...prev, shippingAddress: { ...prev.shippingAddress, [name]: value } }));
      setSelectedAddressId(null); // Deselect radio button on manual input
    }
  };
  return (
    <main className="container ">
      <div className="cart-header">
        <h1 className="fw-bold mb-0">Secure Checkout</h1>
      </div>

      <form onSubmit={handleCheckout}>
        <div className="row g-4">

          {/* 🔹 Left: Forms */}
          <div className="col-lg-7 order-2 order-lg-1">

            {/* Contact */}
            <div className="checkout-card">
              <h3 className="section-title"><i className="bi bi-person-vcard text-primary"></i> Contact Information</h3>
              <div className="form-grid mt-2">
                <div className="form-field form-full">
                  <label htmlFor="email">UserName <span className="req">*</span></label>
                  <input type="text" name="userName" readOnly className="form-input" value={currentUser?.userName || ""} placeholder="Username" required />
                </div>
                <div className="form-field form-full">
                  <label >Phone Number <span className="req">*</span></label>
                  <input type="tel" name="phone" className="form-input" value={currentUser?.phone || ""} placeholder="(+91) 000-0000" autoComplete="tel" />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="checkout-card">
              <h3 className="section-title"><i className="bi bi-geo-alt text-primary"></i> Shipping Address</h3>
              <div className="radio-group mt-3 mb-3">
                {availableAddress.length > 0 &&
                  availableAddress.map((address, index) => (
                    <label className="radio-option" key={index}>
                      <input type="radio" name="shippingAddress" value={JSON.stringify(address)} onChange={updateAddress} className="radio-input" checked={selectedAddressId === address._id} />
                      <div className="radio-visual">
                        <div className="radio-info">
                          <h6>{address.title}</h6>
                          <p>{address.street}, {address.city}, {address.state}, {address.zipCode}</p>
                        </div>
                      </div>
                    </label>
                  ))}
               
            </div>

              <div className="form-grid mt-2">
                  <div className="form-field ">
                    <label htmlFor="title">Title <span class="req">*</span></label>
                    <input type="text" name="title" onChange={updateAddress} value={data.shippingAddress.title} className="form-input" required  placeholder='Home ,Office'/>
                  </div>
                  
                
                <div className="form-field ">
                  <label htmlFor="fname">Full Name <span class="req">*</span></label>
                  <input type="text" id="fname" onChange={updateAddress} value={data.shippingAddress.fullName} name="fullName" className="form-input" required autoComplete="given-name" />
                </div>
                
                <div className="form-field form-full">
                  <label htmlFor="address">Street Address <span class="req">*</span></label>
                  <input type="text" id="address" name="street" onChange={updateAddress} value={data.shippingAddress.street} className="form-input" placeholder="Street, Apt, Suite, etc." required autoComplete="address-line1" />
                </div>
                <div className="form-field">
                  <label htmlFor="address2">Contact Number <span class="req">*</span></label>
                  <input type="tel" id="address2" name="contact" onChange={updateAddress} value={data.shippingAddress.contact} className="form-input" placeholder="(+91) 000-0000" required autoComplete="tel" pattern="[\d\s\-\+\(\)]+" />
                </div>
                <div className="form-field">
                  <label htmlFor="city">City <span class="req">*</span></label>
                  <input type="text" id="city" name="city" onChange={updateAddress} value={data.shippingAddress.city} className="form-input" required autoComplete="address-level2" />
                </div>
                <div className="form-field">
                  <label >State <span class="req">*</span></label>
                  <select id="state" name="state" onChange={updateAddress} value={data.shippingAddress.state} className="form-input" required autoComplete="address-level1" defaultValue="">
                    <option value="" disabled>Select state</option>
                    <option value="Bihar">Bihar</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Goa">Goa</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="country">Country <span class="req">*</span></label>
                  <select name="country" id="" onChange={updateAddress} value={data.shippingAddress.country} className="form-input" required autoComplete="country" defaultValue="">
                    <option value="" disabled>Select country</option>
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="zip">ZIP Code <span class="req">*</span></label>
                  <input type="text" id="zip" name="zipCode" onChange={updateAddress} value={data.shippingAddress.zipCode} className="form-input" required autoComplete="postal-code" />
                </div>
              </div>
              <div className="mt-3 form-check">
                <input
                  type="checkbox"
                  id="saveAddress"
                  name="saveAddress"
                  className="form-check-input"
                  checked={data.saveAddress}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor="saveAddress">
                  Save this address for next time
                </label>
              </div>
            

          </div>

          {/* Shipping Method */}
          <div className="checkout-card">
            <h3 className="section-title"><i className="bi bi-truck text-primary"></i> Shipping Method</h3>
            <div className="radio-group mt-3">
              <label className="radio-option">
                <input type="radio" name="shippingMethod" value="0" onChange={handleChange} className="radio-input" checked={data.shippingMethod === "0"} />
                <div className="radio-visual">
                  <div className="radio-info"><h6>Standard Shipping</h6><p>5–7 business days</p></div>
                  <strong>Free</strong>
                </div>
              </label>
              <label className="radio-option">
                <input type="radio" name="shippingMethod" value="49" onChange={handleChange} className="radio-input" checked={data.shippingMethod === "49"} />
                <div className="radio-visual">
                  <div className="radio-info"><h6>Express Shipping</h6><p>2–3 business days</p></div>
                  <strong>Rs 49</strong>
                </div>
              </label>
              <label className="radio-option">
                <input type="radio" name="shippingMethod" value="99" onChange={handleChange} className="radio-input" checked={data.shippingMethod === "99"} />
                <div className="radio-visual">
                  <div className="radio-info"><h6>Next-Day Delivery</h6><p>Order before 2 PM EST</p></div>
                  <strong>Rs 99</strong>
                </div>
              </label>
            </div>
          </div>

          {/* Payment */}
          <div className="checkout-card">
            <h3 className="section-title"><i className="bi bi-credit-card text-primary"></i> Payment Method</h3>
            <div className="radio-group mt-3 mb-3">
              <label className="radio-option">
                <input type="radio" name="paymentMethod" value="cash" onChange={handleChange} className="radio-input" checked={data.paymentMethod === "cash"} />
                <div className="radio-visual"><div className="radio-info"><h6>Cash on Delivery</h6><p>Pay with cash when your order is delivered</p></div><i className="bi bi-cash-stack fs-4 text-muted"></i></div>
              </label>
              <label className="radio-option">
                <input type="radio" name="paymentMethod" value="paypal" onChange={handleChange} className="radio-input" checked={data.paymentMethod === "paypal"} />
                <div className="radio-visual"><div className="radio-info"><h6>PayPal</h6><p>Fast & secure checkout</p></div><i className="bi bi-paypal fs-4 text-muted"></i></div>
              </label>
            </div>
            {/* <div className="form-grid">
                <div className="form-field form-full">
                  <label htmlFor="cc-name">Cardholder Name <span class="req">*</span></label>
                  <input type="text" id="cc-name" className="form-input" placeholder="As it appears on card" required autoComplete="cc-name" />
                </div>
                <div className="form-field form-full">
                  <label htmlFor="cc-number">Card Number <span class="req">*</span></label>
                  <input type="text" id="cc-number" className="form-input" placeholder="0000 0000 0000 0000" required maxLength="19" pattern="\d{4}[\s\-]?\d{4}[\s\-]?\d{4}[\s\-]?\d{4}" />
                </div>
                <div className="form-field">
                  <label htmlFor="cc-exp">Expiration <span class="req">*</span></label>
                  <input type="text" id="cc-exp" className="form-input" placeholder="MM/YY" required maxLength="5" pattern="\d{2}/\d{2}" />
                </div>
                <div className="form-field">
                  <label htmlFor="cc-cvv">CVV <span class="req">*</span></label>
                  <input type="text" id="cc-cvv" className="form-input" placeholder="123" required maxLength="4" pattern="\d{3,4}" />
                </div>
              </div> */}
          </div>

        </div>

        {/* 🔹 Right: Summary */}
        <div className="col-lg-5 order-1 order-lg-2" >
          <div className="checkout-summary">
            <h3 className="section-title mb-3">Order Summary</h3>

            {items.map((item) => (
              <div className="summary-item">
                <div className="item-thumb">
                  <img src={`${API_URL}/images/${item.product?.images?.[0]}` || "https://placehold.co/100x100"} alt="" width="48" height="48" style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                </div>

                <div className="flex-grow-1 w-75">
                  <div className="item-name">{item.product?.name}</div>
                  <small className="text-muted">
                    <strong>Color : </strong> {item.data?.color || (item.color ? item.color : item.product?.color[0])}
                  </small>
                </div>
                <span className="item-qty"> {items.length}</span>

                <div className="item-price text-end" >
                  <div>Rs {item?.product?.price?.price}</div>
                  <span className="badge bg-light text-dark border">Qty: x{item.quantity || item.data?.quantity}</span>
                </div>
              </div>


            ))}


            <div className="coupon-box">
              <input type="text" readOnly className="coupon-input" placeholder="Discount code" />
              <button type="button" disabled className="btn btn-outline-secondary px-3">Apply</button>
            </div>

            <div className="summary-row"><span>Subtotal</span><span>Rs {subtotal}</span></div>
            <div className="summary-row"><span>Shipping</span><span className="text-success">{shipping === 0 ? 'Free' : 'Rs ' + summary.shipping}</span></div>
            <div className="summary-row"><span>{data.shippingMethod == 49 ? 'Express Delivery' : data.shippingMethod == 99 ? 'Next-Day Delivery' : 'Standard Delivery'}</span><span>{data.shippingMethod == 0 ? 'Free' : 'Rs ' + data.shippingMethod}</span></div>
            <div className="summary-total"><span>Total</span><span>Rs {total}</span></div>

            <button type="submit" className="btn-checkout mt-3">
              <i className="bi bi-lock-fill"></i> Place Order
            </button>

            <div className="trust-badges">
              <span className="trust-badge"><i className="bi bi-shield-check text-success"></i> SSL Secured</span>
            </div>
          </div>
        </div>

      </div>
    </form>
    </main >
  )
}

export default Checkout