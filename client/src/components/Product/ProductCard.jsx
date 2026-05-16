import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext.jsx';
import CartButton from './CartButton.jsx';
import WishListButton from './WishListButton';
import QuickView from './QuickView.jsx';


const API_URL = import.meta.env.VITE_API_URL

function ProductCard({ product, actionTaken }) {
  const { currentUser, updateUser } = useContext(AuthContext)
  const [show, setShow] = useState(false);
  const [highlights, setHighlights] = useState('');
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [data, setData] = useState({
    color: product.color[0],
    quantity: 1,
  });
  useEffect(() => {
    if (product.highlights) {
      setHighlights(product.highlights.join(', '));
    }
  },[])


  const inStock = product.inventry.quantity > 0

  const isNew = new Date(product.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000);
  const discount = Math.abs(Math.floor(((product.price.compareAtPrice - product.price.price) / product.price.compareAtPrice) * 100));
  const tranding = new Date(product.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) && product.totalSold > 100;

  const averageRating = product.reviews?.length > 0 
    ? (product.reviews.reduce((acc, review) => acc + (review.rating || 0), 0) / product.reviews.length).toFixed(1)
    : "0.0";
  const avg = Number(averageRating);

  const top = avg >= 4.5;


  return (
    <div className="col" data-category="backpacks" data-price="129" data-color="black" data-rating="4.5" data-stock="in">
      <div className="product-card">
        <div className="product-badges">
          <span class={`product-badge ${isNew ? 'bg-success text-white' : tranding ? 'bg-info text-white' : top ? 'bg-primary' : discount > 50 ? 'bg-warning ' : ''} text-dark`}>{isNew ? 'New' : tranding ? 'Trending' : top ? 'Popular' : discount > 50 ? 'Sale' : ''}</span>
          <WishListButton productId={product._id} actionTaken={actionTaken} />
        </div>
        <div className="product-img-wrapper" style={{ height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: '#f8f9fa' }}>
          <img src={`${API_URL}/images/${product.images?.[0]}`} className="product-img w-100 h-100" style={{ objectFit: 'cover' }} alt={product.name} />
        </div>
        <div className="product-info">
          <Link to={`/product/${product._id}`} className="text-decoration-none ">
            <div className="product-title" style={{ maxHeight: '50px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}><strong>{product.name}</strong></div>
            {product.reviews?.length > 0 && <div className="text-warning mb-1 small">
              {[1, 2, 3, 4, 5].map((num) => (
                <i key={num} className={`bi ${
                  avg >= num 
                    ? 'bi-star-fill' 
                    : avg >= num - 0.5 
                      ? 'bi-star-half' 
                      : 'bi-star'
                }`}></i>
              ))}
              <span className="text-muted"> ({averageRating})</span>
            </div>}
            <p className="text-muted small mb-2">{highlights}</p>
            <div className="d-flex justify-content-between align-items-center">
              <span className="product-price">RS({product?.price?.price})</span>
              <small>{product.price.compareAtPrice && <del className="text-muted">RS({product.price.compareAtPrice})</del>}</small>
            </div>
          </Link>
          <div className="quick-actions ">
            <button className="btn-quick btn " onClick={handleShow}>
              <i className="bi bi-eye"></i> Quick
            </button>
            <CartButton productId={product._id} data={data} />
          </div>
          <div className={`stock-status text-${inStock ? 'success' : 'danger'}`}><i className={`bi ${inStock ? 'bi-check-circle-fill' : 'bi-x-circle-fill'} me-1`}></i> {inStock ? 'In Stock' : 'Out of Stock'}</div>
        </div>
      </div>
      <QuickView product={product} show={show} handleClose={handleClose} />
    </div>
  )
}

export default ProductCard