import React from 'react'
import { useLocation, Link } from 'react-router-dom';
import Dropdown from 'react-bootstrap/Dropdown';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const {currentUser ,logout} = useContext(AuthContext);
  const location = useLocation();
  const path = location.pathname;
  const isHome = path === '/';
  const isShop = path === '/shop';
  const isAbout = path === '/about';
  const isContact = path === '/contact';

  return (
    <>
      <nav className="navbar navbar-expand-lg desktop-nav d-lg-flex">
        <div className="container">
          <Link className="navbar-brand fw-bold fs-4" to="/">
            <i className="bi bi-bag-check-fill text-primary me-2"></i>LuxeCarry
          </Link>

          <div className="collapse navbar-collapse justify-content-center" id="mainNav">
            <ul className="navbar-nav">
              <li className="nav-item"><Link className={`nav-link ${isHome ? 'active' : ''}`} to="/"> Home</Link></li>
              <li className="nav-item"><Link className={`nav-link ${isShop ? 'active' : ''}`} to="/shop">Shop</Link></li>
              <li className="nav-item"><Link className={`nav-link ${isAbout ? 'active' : ''}`} to="/about">About</Link></li>
              <li className="nav-item"><Link className={`nav-link ${isContact ? 'active' : ''}`} to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="d-flex align-items-center gap-4">
             <Link to="/wishlist" className="text-dark position-relative fs-5 opacity-hover">
              <i className="bi bi-heart"></i>
             {currentUser && currentUser.wishlist.length > 0 && <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary border border-white"
                style={{ fontSize: '0.65rem', padding: '0.35em 0.5em' }}>
                {currentUser.wishlist.length}
              </span>}
            </Link>

            <Link to="/cart" className="text-dark position-relative fs-5 opacity-hover">
              <i className="bi bi-bag"></i>
              {currentUser && currentUser.cart.length > 0 && <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary border border-white"
                style={{ fontSize: '0.65rem', padding: '0.35em 0.5em' }}>
                {currentUser.cart.length}
              </span>}
            </Link>
            <Dropdown>
              <Dropdown.Toggle variant="none" id="dropdown-basic" className="text-dark fs-4 opacity-hover p-0 border-0">
               <i className="bi bi-person"></i>
              </Dropdown.Toggle>

              <Dropdown.Menu>
                {currentUser &&
               <>
                <Dropdown.Item href="/my-orders"> <i className="bi bi-bag-check-fill me-2"></i> My Orders</Dropdown.Item>
                <Dropdown.Item href="/account"> <i className="bi bi-person-fill me-2"></i> My Account</Dropdown.Item>
                <Dropdown.Divider />
               </>
                }
          
                { !currentUser ? (
                  <Dropdown.Item href="/login">Login</Dropdown.Item>
                ) : (
                  <Dropdown.Item onClick={logout} className='text-danger'> <i className="bi bi-box-arrow-right me-2"></i> Logout</Dropdown.Item>
                )}
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </div>
      </nav>

      <nav className="mobile-bottom-nav d-flex d-lg-none">
        <Link to="/" className={`mobile-nav-item ${isHome ? 'active' : ''}`} data-target="home">
          <i className="bi bi-house-door-fill"></i>
          <span>Home</span>
        </Link>
        <Link to="/shop" className={`mobile-nav-item ${isShop ? 'active' : ''}`} data-target="shop">
          <i className="bi bi-bag-check-fill"></i>
          <span>Shop</span>
        </Link>
        <Link to="/about" className={`mobile-nav-item ${isAbout ? 'active' : ''}`} data-target="about">
          <i className="bi bi-info-circle-fill"></i>
          <span>About</span>
        </Link>
        <Link to="/contact" className={`mobile-nav-item ${isContact ? 'active' : ''}`} data-target="contact">
          <i className="bi bi-telephone-fill"></i>
          <span>Contact</span>
        </Link>
      </nav>
    </>
  )
}

export default Navbar