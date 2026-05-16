import { Link, useParams, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { useEffect, useContext, useState } from 'react';
const API_URL = import.meta.env.VITE_API_URL
import ReviewCard from '../components/ReviewCard';
import { AuthContext } from '../context/AuthContext.jsx';
import { toast } from 'react-toastify';
import CartButton from '../components/Product/CartButton.jsx';
import WishListButton from '../components/Product/WishListButton.jsx';


function Product() {
  const { id: productId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('description');
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const { currentUser, updateUser, isLoading: authLoading } = useContext(AuthContext)
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  
  const [data, setData] = useState({
    color: selectedColor,
    quantity: 1,
  });

  const fetchProduct = async () => {
    setIsLoading(true);
    axios.get(`${API_URL}/product/${productId}`)
      .then(response => {
        setProduct(response.data);
        setReviews(response.data.reviews || []);
        setError(null);
      })
      .catch(error => {
        console.error(error);
        setError(error.response?.data?.error || "Product not found");
      })
      .finally(() => setIsLoading(false));
  }
  useEffect(() => {
    fetchProduct();
  }, [productId]);

  useEffect(() => {
    if (product?.color?.length > 0) {
      setSelectedColor(product.color[0]);
    }
   
  }, [product]); 

  useEffect(() => {
    if (product) {
      setData(prev => ({ ...prev, color: selectedColor }));
    }
  }, [selectedColor]);


   const handleQuantityChange = ( newQty) => {
    const qty = Math.max(1, parseInt(newQty) || 1);
    setData(prev => ({ ...prev, quantity: qty }));
  };


  if (isLoading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container py-5 text-center">
        <i className="bi bi-exclamation-circle display-1 text-danger mb-4"></i>
        <h2 className="fw-bold">{error || "Product Not Found"}</h2>
        <p className="text-muted">The product you are looking for might have been removed or the link is broken.</p>
        <Link to="/shop" className="btn btn-primary rounded-pill px-4">Back to Shop</Link>
      </div>
    );
  }

  const images = product.images?.length > 0 ? product.images : [
    "https://placehold.co/800x800/e2e8f0/1e293b?text=No+Image+Available"
  ];
  const discount = Math.floor((product?.price?.discount)) || 0
  const inStoke = product?.inventry?.quantity > 0;
  const availableColor = product?.color?.length > 0 ? product?.color : ["#000000"]
  const highlights = product?.highlights || [];

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, item) => acc + (item.rating || 0), 0) / reviews.length).toFixed(1)
    : "0.0";
  const avg = Number(averageRating);

  return (
    <>

    
      <main className="container py-2">
        <div className="row g-5">
          {/* <!-- Gallery --> */}
          <div className="col-lg-6">
            <div className="gallery-container sticky-top" style={{ top: '80px' }}>
              <img
                src={`${API_URL}/images/${images[activeImage]}`} 
                className="gallery-main img-fluid rounded-4 shadow-sm mb-3 transition-all"
                alt="Product view"
              />
              <div className="gallery-thumbs d-flex gap-2">
                {images.map((img, index) => (
                  <img
                    key={index}
                    src={`${API_URL}/images/${img}`}
                    className={`gallery-thumb rounded-3 border ${activeImage === index ? 'border-primary border-2 shadow-sm' : ''}`}
                    alt={`Thumbnail ${index + 1}`}
                    style={{ width: '80px', cursor: 'pointer', transition: '0.3s' }}
                    onClick={() => setActiveImage(index)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* <!-- Product Info --> */}
          <div className="col-lg-6">
            <div className="product-info ps-lg-4">
                <span className="badge bg-primary-subtle text-primary mb-2 px-3 py-2 rounded-pill" style={{ width: 'fit-content' }}>Best Seller</span>
              <h1 className="product-title fw-bold display-6 mb-3">{product.name}</h1>
              {reviews.length > 0 &&
                <div className="rating-badge">
                  <span className="text-warning">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <i key={num} className={`bi ${
                        avg >= num 
                          ? 'bi-star-fill' 
                          : avg >= num - 0.5 
                            ? 'bi-star-half' 
                            : 'bi-star'
                      }`}></i>
                    ))}
                  </span>
                  <span className="text-muted">({averageRating}) • {reviews.length} Reviews</span>
                </div>}



              <div className="price-box">
                <span className="price-main">${product.price?.price}</span>
                {product.price?.compareAtPrice && <span className="price-old">${product.price.compareAtPrice}</span>}
                {discount > 0 && <span className="badge bg-success-subtle text-success px-2 py-1">Save {discount}%</span>}
              </div>

              <div className={`${inStoke ? 'stock-indicator' : 'text-danger fw-bold mb-3'}`}><i className={`bi ${inStoke ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}`}></i> {inStoke ? 'In Stock & Ready to Ship' : 'Out of Stock'}</div>

              {highlights.length > 0 ? (
                <ul className=" mb-3">
                  {highlights.map((h, i) => (
                    <li key={i} className="text-muted small ">{h}</li>
                  ))}
                </ul>
              ) : (
                <p className="desc-text">Premium quality materials and expert craftsmanship.</p>
              )}

             <div className="d-flex gap-3">
               {/* <!-- Color Selector --> */}
              {availableColor &&
                <div className="option-group">
                  <label className="option-label">Color: <span className="text-muted fw-normal">{selectedColor}</span></label>
                  <div className="option-list">
                    {availableColor.map((color, index) => (
                      <label key={index} className="option-item">
                        <input type="radio" name="color" value={color} checked={selectedColor === color} onChange={() => setSelectedColor(color)} className="color-input" />
                        <span className={`color-chip ${selectedColor === color ? 'active' : ''}`} style={{ backgroundColor: color }}></span>
                      </label>
                    ))}
                  </div>
                </div>}

              {/* <!-- Size Selector --> */}
              {/* {availableSize &&
                <div className="option-group ms-3">
                  <label className="option-label">Capacity</label>
                  <div className="option-list">
                    {availableSize.map((size, index) => (
                      <label key={index} className="option-item">
                        <input type="radio" name="size" value={size} checked={selectedSize === size} onChange={() => setSelectedSize(size)} className="size-input" />
                        <span className={`size-chip ${selectedSize === size ? 'active' : ''}`}>{size}</span>
                      </label>
                    ))}
                  </div>
                </div>} */}
             </div>

                 <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                    <span className="fw-medium">Qty:</span>
                    <div className="qty-control d-flex align-items-center border rounded-pill px-2 py-1 bg-light">
                      <button
                        className="btn btn-sm btn-link text-dark text-decoration-none px-3"
                        onClick={() => handleQuantityChange(( data.quantity || 1 ) - 1)}
                      >−</button>
                      <span className="px-3 fw-bold">{ data.quantity }</span>
                      <button
                        className="btn btn-sm btn-link text-dark text-decoration-none px-3"
                        onClick={() =>{
                          if(product.inventry.quantity < (data.quantity || 1) + 1) return toast.error("Out of stock");
                           handleQuantityChange(( data.quantity || 1 ) + 1)
                        }}
                      >+</button>
                    </div>
                  </div>


              <div className="d-flex gap-3 ">
                
                  <CartButton productId={productId} data={data} />
                <WishListButton productId={product._id} />

              </div>
            

              {/* <!-- Trust Badges -->  */}
              <div className="trust-row">
                <div className="trust-item"><i className="bi bi-truck text-primary fs-5"></i> { product?.price?.price > 500 ? 'Free ' : 'Rs 69'} Shipping</div>
                <div className="trust-item"><i className="bi bi-shield-check text-primary fs-5"></i> {product.warranty ? product.warranty : '0'}-Year Warranty</div>
                <div className="trust-item"><i className="bi bi-arrow-return-left text-primary fs-5"></i> {product.return ? product.return : 'No '} Returns</div>
              </div>
            </div>
          </div>
        </div>
      </main>


      <section className="container py-5">
        <ul className="nav nav-tabs-custom mb-0" id="productTab" role="tablist">
          <li className="nav-item">
            <button
              className={`nav-link border-0 ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link border-0 ${activeTab === 'specs' ? 'active' : ''}`}
              onClick={() => setActiveTab('specs')}
            >
              Specifications
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link border-0 ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({reviews?.length || 0})
            </button>
          </li>
        </ul>
        <div className="tab-content-custom">
          <div className={`tab-pane fade ${activeTab === 'description' ? 'show active' : 'd-none'}`} id="description" role="tabpanel">
            <p className="mb-0 text-muted lh-lg">{product.description}</p>
          </div>
          <div className={`tab-pane fade ${activeTab === 'specs' ? 'show active' : 'd-none'}`} id="specs" role="tabpanel">
            <div className="p-3 bg-light rounded-3">
              <p className="mb-0 text-muted lh-lg"><strong>Technical Specs:</strong> 1000D Ballistic Nylon, YKK Zippers, 28L Capacity, Padded 16" Laptop Sleeve, Water-resistant DWR coating, and Ergonomic mesh straps.</p>
            </div>
          </div>
          <div className={`tab-pane fade ${activeTab === 'reviews' ? 'show active ' : 'd-none'}`} id="reviews" role="tabpanel">
            {reviews.length > 0 ? (
              <div className="row g-4">
                {reviews.map((review, idx) => (
                  <ReviewCard key={idx} review={review} />
                ))}
              </div>
            ) : (
              <div className="text-center py-5">
                <i className="bi bi-star-fill d-block display-1 text-muted mb-4"></i>
                <h3 className="fw-bold mb-2">No Reviews Yet</h3>
                <p className="text-muted">Be the first to review this product.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default Product