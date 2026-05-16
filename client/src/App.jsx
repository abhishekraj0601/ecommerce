import { useState } from 'react'
import './App.css'
import './Admin.css'
import Home from './Pages/Home'
import { BrowserRouter as Router, Routes, Route, Outlet, Link, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Shop from './Pages/Shop'
import Product from './Pages/Product'
import { ToastContainer, toast } from 'react-toastify';
import Cart from './Pages/Cart'
import Order from './Pages/Order'
import Contact from './Pages/Contact'
import About from './Pages/About'
import Admin from './Pages/Admin'
import Login from './Pages/Login'
import Checkout from './Pages/Checkout'
import Wishlist from './Pages/Wishlist'
import Account from './Pages/Account'
import { AuthContextProvider } from './context/AuthContext'
import ProtectedRoutes from './ProtectedRoutes'
import { StatusProvider } from './context/StatusContext'


const Layout = () => {
  const location = useLocation();
  const page = location.pathname.split('/')[1];
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}

function App() {

  return (
    <>
      <AuthContextProvider>
        <StatusProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoutes/>}>
              <Route path="/admin" element={<Admin />} />
            </Route>
            <Route element={<Layout />}>
              <Route element={<ProtectedRoutes />}>
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/my-orders" element={<Order />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/account" element={<Account />} />
              </Route>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<Product />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
            </Route>

          </Routes>
        </Router>
        </StatusProvider>
      </AuthContextProvider>
      <ToastContainer
        position="top-right"
        autoClose={500}
        hideProgressBar
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover={false}
        theme="light"
      />
    </>
  )
}

export default App
