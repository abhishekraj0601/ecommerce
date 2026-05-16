import React, { useState, useContext } from 'react'
import axios from 'axios';
import { AuthContext } from '../context/AuthContext.jsx';
import { toast } from 'react-toastify';
import { useNavigate, useLocation } from 'react-router-dom';
import PasswordForget from '../components/PasswordForget.jsx';
const API_URL = import.meta.env.VITE_API_URL

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('login');
  const [isLoading , setIsLoading] = useState(false)
  const [showForgetPassword, setShowForgetPassword] = useState(false);
  const { currentUser , updateUser} = useContext(AuthContext)
  const [formDate , setFormDate] = useState({
    email:'',
    password:'',
    userName:'',
    confirmPassword:'',
    remember:false,
    admin:false
  })

  const handleForgetPassword = () => {
    setShowForgetPassword(true);
  };
  const handleClose = () => {
    setShowForgetPassword(false);
  }
  const signin = async (e) => {
    e.preventDefault();
    if(!formDate.email || !formDate.email.trim()) return toast.error("Email is required");
    if(!formDate.password) return toast.error("Password is required");
    setIsLoading(true)
    axios.post(`${API_URL}/login`, formDate, { withCredentials: true })
      .then(res => {
        toast.success(res.data.message);
        updateUser(res.data.user);
        const from = location.state?.from || '/';
        navigate(from, { replace: true });
      })
      .catch(err => {
        toast.error(err.response.data.message || "Something went wrong")
      })
     .finally(() => {
      setIsLoading(false)
     })

  }
  const singUp = async (e) => {
    e.preventDefault();
    if (formDate.userName.trim().length < 3 || formDate.userName.trim().length > 20) return toast.error("Username must be between 3 and 20 characters");
    if (formDate.email.trim().length < 3 || formDate.email.trim().length > 40) return toast.error("Email must be between 3 and 40 characters");
    if (formDate.password.trim().length < 8) return toast.error("Password must be at least 8 characters");
    if (formDate.password !== formDate.confirmPassword) return toast.error("Passwords do not match");
    setIsLoading(true)
    axios.post(`${API_URL}/register`, formDate, { withCredentials: true })
      .then(res => {
        toast.success(res.data.message);
        updateUser(res.data.user);
        const from = location.state?.from || '/';
        navigate(from, { replace: true });
      })
      .catch(err => {
        console.log(err);
        toast.error(err.response.data.message || "Something went wrong")
      })
     .finally(() => {
      setIsLoading(false)
     })
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setFormDate({
      ...formDate,
      email:'',
      password:'',
      userName:'',
      confirmPassword:'',
      admin:false
    })  
  };
  const handleChange = (e) => {
    const { name, value , type , checked} = e.target
    setFormDate(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  return (
    <main className="auth-wrapper">
    <div className="auth-container">
      
      {/* Brand Panel (Desktop) */}
      <div className="auth-brand d-none d-lg-flex">
        <div className="auth-brand-content">
          <h1 className="display-5 fw-bold mb-3"><i className="bi bi-bag-check-fill me-2"></i>LuxeCarry</h1>
          <p className="lead mb-4 opacity-75">Premium bags engineered for modern movement. Join 50,000+ travelers who carry smarter.</p>
          <div className="d-flex justify-content-center gap-2 opacity-50 small">
            <i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i>
            <span>4.9/5 from 2.5k+ reviews</span>
          </div>
        </div>
      </div>

      {/* Form Panel */}
      <div className="auth-form-col">
        <div className="mobile-header">
          <h3 className="fw-bold mb-0"><i className="bi bi-bag-check-fill text-primary me-2"></i>LuxeCarry</h3>
        </div>

        <div className="tab-content-wrapper">
          <div className="tab-content">
            {/* Login */}
            <div className={`tab-pane fade ${activeTab === 'login' ? 'show active' : ''}`} id="login" role="tabpanel">
              <div className="text-center mb-4">
                <h4 className="fw-bold mb-1">Welcome Back</h4>
                <p className="text-muted small mb-0">Enter your credentials to continue</p>
              </div>
              <form onSubmit={signin} >
                <div className="mb-3"><label className="form-label">Email Address</label>
                 <input type="email" onChange={handleChange} name='email' value={formDate.email} className="form-input" placeholder="you@example.com" required /></div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1"><label className="form-label mb-0">Password</label><button type="button" onClick={handleForgetPassword} className="btn btn-light p-0 small">Forgot?</button></div>
                  <input type="password" onChange={handleChange} name='password' value={formDate.password} className="form-input" placeholder="••••••••" required />
                </div>
                <div className="mb-4 form-check"><input type="checkbox" name='remember' value={formDate.remember} onChange={handleChange} className="form-check-input" id="rem" /><label className="form-check-label small" htmlFor="rem">Keep me signed in</label></div>
                <button type="submit" className="btn-primary-auth mb-3">Sign In</button>
              </form>
              <div className="divider">or continue with</div>
              <div className="row g-3 mb-3">
                <div className="col-12"><a href="#" className="btn-social w-100"><i className="bi bi-google text-danger"></i> Google</a></div>
              </div>
              <p className="text-center text-muted small mb-0">
                New here? <button className="btn btn-link link-accent p-0 border-0 align-baseline small" onClick={() => handleTabChange('signup')}>Create account</button>
              </p>
            </div>

            {/* Signup */}
            <div className={`tab-pane fade ${activeTab === 'signup' ? 'show active' : ''}`} id="signup" role="tabpanel">
              <div className="text-center mb-4">
                <h4 className="fw-bold mb-1">Create Account</h4>
                <p className="text-muted small mb-0">Start your premium journey today</p> 
              </div>
              <form onSubmit={singUp}>
                <div className="mb-3"><label className="form-label">Full Name</label><input type="text" onChange={handleChange} value={formDate.userName} className="form-input" name='userName' placeholder="John Doe" required /></div>
                <div className="mb-3"><label className="form-label">Email Address</label><input type="email" onChange={handleChange} value={formDate.email} className="form-input" name='email' placeholder="you@example.com" required /></div>
                <div className="mb-3"><label className="form-label">Password</label><input type="password" onChange={handleChange} value={formDate.password} className="form-input" name='password' placeholder="Min 8 chars" required minLength="8" /></div>
                <div className="mb-3"><label className="form-label">Confirm Password</label><input type="password" onChange={handleChange} value={formDate.confirmPassword} className="form-input" name='confirmPassword' placeholder="Min 8 chars" required minLength="8" /></div>
                <div className="mb-4 form-check">
                  <input type="checkbox" className="form-check-input" name='admin' onChange={handleChange} value={formDate.admin} id="terms"/>
                  <label className="form-check-label small"  htmlFor="terms">Admin ?</label>
                </div>
                <button type="submit" className="btn-primary-auth mb-3">Create Account</button>
              </form>
             
              <p className="text-center text-muted small mb-0">
                Have an account? <button className="btn btn-link link-accent p-0 border-0 align-baseline small" onClick={() => handleTabChange('login')}>Sign in</button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* modela */}

    <PasswordForget show={showForgetPassword} handleClose={handleClose}/>
  </main>
  )
}

export default Login