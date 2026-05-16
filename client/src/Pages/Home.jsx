import React from 'react'
import ProductCard from '../components/Product/ProductCard'
import NewsLetter from '../components/NewsLetter'
import axios from 'axios';
import { useState, useEffect } from 'react';
import ProductCardVertical from '../components/Product/ProductCardVertical';
import Reviews from '../components/Reviews';
const API_URL = import.meta.env.VITE_API_URL


function Home() {
  const [products, setProducts] = useState([]);
  const [trandingLoading, setTrandingLoading] = useState(true)
  const [trandingError, setTrandingError] = useState(null)
  const [TopRated, setTopRated] = useState([]);
  const [ratedError, setRatedError] = useState(null)
  const [ratedLoading, setRatedLoading] = useState(true)

  const fatchProduct = async () => {
    axios.get(`${API_URL}/product`)
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.log(error);
        setTrandingError(error)
      })
      .finally(() => {
        setTrandingLoading(false)
      })
  }
  const fatchTopRated = async () => {
    setRatedLoading(true);
    axios.get(`${API_URL}/product/top-rated`)
      .then(response => {
        setTopRated(response.data);
      })
      .catch(error => {
        console.log(error);
        setRatedError(error)
      })
      .finally(() => {
        setRatedLoading(false)
    })
  }


  useEffect(() => {
    fatchProduct();
    fatchTopRated();
  }, []);

  return (
    <>
      <section className="hero text-center">
        <div className="container">
          <span className="hero-badge d-inline-block mb-3">Spring Collection 2026</span>
          <h1 className="display-4 fw-bold mb-3">Elevate Your Everyday Carry</h1>
          <p className="text-muted fs-5 mb-4 mx-auto" >
            Crafted with premium materials, designed for modern movement. Discover bags that blend style, durability, and smart functionality.
          </p>
          <a href="#shop" className="btn-primary-modern">Explore Collection</a>
        </div>
      </section>


      <section id="top-products" className="container py-4 mb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold mb-0">🔥 Top Rated This Week</h2>
          <a href="#shop" className="text-decoration-none fw-semibold text-primary">View All <i className="bi bi-arrow-right-short"></i></a>
        </div>
         {ratedLoading && !ratedError && <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading...</p>
        </div>}

        {ratedError && !ratedLoading && <div className="text-center py-5">
          <div className=' alert alert-danger' role='alert'>
            {ratedError.message}
          </div>
        </div>}

        
        {!ratedLoading && !ratedError && TopRated.length === 0 && 
          <div className="cart-empty text-center py-5">
          <i className="bi bi-emoji-frown d-block display-1 text-muted mb-4"></i>
          <h3 className="fw-bold mb-2">No products found</h3>
          <p className="text-muted mb-4">We couldn't find any tranding products. Try checking back later.</p>

        </div>
        }
        {!ratedLoading && !ratedError && TopRated.length > 0 && <p className="results-count mb-0"><span id="resultsCount">{TopRated.length}</span> products found</p>}

       {!ratedLoading && !ratedError && TopRated.length > 0 &&
        <div className="row g-3">
          {TopRated.map((product) => (
            <ProductCardVertical key={product._id} product={product} />
          ))}

        </div>
        } 

      </section>



      <section id="shop" className="container py-3">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold mb-0">Trending Now</h2>
          <a href="#" className="text-decoration-none fw-semibold text-primary">View All <i className="bi bi-arrow-right-short"></i></a>
        </div>
        {trandingLoading && !trandingError && <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading...</p>
        </div>}

        {trandingError && !trandingLoading && <div className="text-center py-5">
          <p>{trandingError.message}</p>
        </div>}

        {!trandingLoading && !trandingError && products.length === 0 && 
          <div className="cart-empty text-center py-5">
          <i className="bi bi-emoji-frown d-block display-1 text-muted mb-4"></i>
          <h3 className="fw-bold mb-2">No products found</h3>
          <p className="text-muted mb-4">We couldn't find any tranding products. Try checking back later.</p>

        </div>
        }
        {!trandingLoading && !trandingError && products.length > 0 &&

          <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3 g-md-4">

            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}

          </div>
        }
      </section>

      <Reviews />



      <section class="container py-5 my-4">
        <div class="row g-4">

          <div class="col-6 col-md-3">
            <div class="feature-card-modern">
              <div class="feature-icon-modern bg-gradient-primary">
                <i class="bi bi-truck"></i>
                <div class="icon-glow"></div>
              </div>
              <h6 class="feature-title">Free Shipping</h6>
              <p class="feature-desc">On orders over $99</p>
              <div class="feature-badge">🚀 Fast Delivery</div>
            </div>
          </div>

          <div class="col-6 col-md-3">
            <div class="feature-card-modern">
              <div class="feature-icon-modern bg-gradient-success">
                <i class="bi bi-shield-check"></i>
                <div class="icon-glow"></div>
              </div>
              <h6 class="feature-title">2-Year Warranty</h6>
              <p class="feature-desc">Quality guaranteed</p>
              <div class="feature-badge">✅ Protected</div>
            </div>
          </div>

          <div class="col-6 col-md-3">
            <div class="feature-card-modern">
              <div class="feature-icon-modern bg-gradient-warning">
                <i class="bi bi-arrow-return-left"></i>
                <div class="icon-glow"></div>
              </div>
              <h6 class="feature-title">30-Day Returns</h6>
              <p class="feature-desc">No questions asked</p>
              <div class="feature-badge">↩️ Easy</div>
            </div>
          </div>

          <div class="col-6 col-md-3">
            <div class="feature-card-modern">
              <div class="feature-icon-modern bg-gradient-info">
                <i class="bi bi-lock"></i>
                <div class="icon-glow"></div>
              </div>
              <h6 class="feature-title">Secure Payment</h6>
              <p class="feature-desc">SSL encrypted checkout</p>
              <div class="feature-badge">🔒 Safe</div>
            </div>
          </div>

        </div>
      </section>

      <NewsLetter />
    </>
  )
}

export default Home