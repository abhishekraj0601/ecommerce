import React from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/Product/ProductCard'
import axios from 'axios';
import { useState, useEffect } from 'react';
import NewsLetter from '../components/NewsLetter';
const API_URL = import.meta.env.VITE_API_URL

function Shop() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter , setFilter] = useState("featured");
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
 
  const fatchProduct = async () => {
    setIsLoading(true);
    axios.get(`${API_URL}/product`)
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.log(error);
        setError(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  useEffect(() => {
    fatchProduct();
  }, []);

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  const filteredItem = () => {
    if (filter === "featured") {
      return products.filter(product => product.featured === true);
    }
  }



  return (
    <>

      <main className="container ">

        <div className="shop-header d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <h1 className="fw-bold mb-1">All Bags</h1>
            <p className="results-count mb-0"><span id="resultsCount">{products.length}</span> products found</p>
          </div>

          <div className="d-flex align-items-center gap-2">



            <button className="btn btn-outline-primary d-md-none d-flex align-items-center gap-2 px-3" data-bs-toggle="offcanvas" data-bs-target="#filtersOffcanvas">
              <i className="bi bi-funnel"></i> Filter
            </button>

            <div className="d-flex align-items-center gap-2">
              <span className="text-muted small d-none d-md-inline">Sort:</span>
              <select className="sort-select" id="sortSelect" value={filter} onChange={handleFilterChange}>
                <option value="featured">Featured</option>
                <option value="tranding">Tranding</option>
                <option value="bestSelling">Best Selling</option>
                <option value="topRated">Top Rated</option>
                <option value="priceLowToHigh">Price: Low to High</option>
                <option value="priceHighToLow">Price: High to Low</option>
                
              </select>
            </div>

          </div>
        </div>

        {isLoading && !error && <div className='text-center py-5'>
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading...</p>
        </div>}

        {error && !isLoading && <div className='text-center py-5'>
         <div className=' alert alert-danger' role='alert'>
            {error.message}
          </div>
        </div>}

        {!isLoading && !error && products.length === 0 && 
         <div className="cart-empty text-center py-5">
          <i className="bi bi-grid d-block display-1 text-muted mb-4"></i>
          <h3 className="fw-bold mb-2">No products found</h3>
          <p className="text-muted mb-4">We couldn't find any products.</p>

        </div>
        }


        { !isLoading && !error && products.length > 0 &&
          <div id="productsGrid" className="products-grid-5">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}

        </div>}

       
        <div className="pagination-container">
          <nav aria-label="Page navigation">
            <ul className="pagination justify-content-center">
              <li className="page-item disabled"><Link className="page-link" to="#"><i className="bi bi-chevron-left"></i></Link></li>
              <li className="page-item active"><Link className="page-link" to="#">1</Link></li>
              <li className="page-item"><Link className="page-link" to="#">2</Link></li>
              <li className="page-item"><Link className="page-link" to="#">3</Link></li>
              <li className="page-item"><Link className="page-link" to="#"><i className="bi bi-chevron-right"></i></Link></li>
            </ul>
          </nav>
          {/* <button className="btn-load-more mt-3">Load More Products</button> */}
        </div>

      </main>
      <NewsLetter />
    </>
  )
}

export default Shop