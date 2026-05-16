import React from 'react'
import { Button, Modal } from 'react-bootstrap'
import axios from 'axios'
import { useState } from 'react'
const API_URL = import.meta.env.VITE_API_URL
import { toast } from 'react-toastify';
import PasswordRest from './PasswordRest'

function PasswordForget( {show, handleClose} ) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
const [resetShow , setResetShow] = useState(false)
const showReset = () => setResetShow(true)
const closeReset = () => setResetShow(false)

  const handleChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.trim()) {
      return toast.error("Email is required");
    }
    // Basic email format validation
    if (!/\S+@\S+\.\S+/.test(email)) {
      return toast.error("Please enter a valid email address");
    }

    setIsLoading(true);
    try {
      const res = await axios.post(`${API_URL}/forgot-password`, { email } , { withCredentials: true });
      toast.success(res.data.message);
      showReset()
      setEmail(''); // Clear input field
      handleClose(); // Close modal on success
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || error.response?.data?.error || "Something went wrong");
    } finally {
      setIsLoading(false);
    }

  };

  return (
    <>
    
     <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Reset Your Password</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-3">Enter your email address and we'll send you a secure link to reset your password.</p>
          
          <form id="forgotPasswordForm" noValidate onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="resetEmail" className="form-label fw-medium">Email Address</label>
              <input
                type="email"
                className="form-control"
                id="resetEmail"
                name="email"
                value={email}
                onChange={handleChange}
                placeholder="name@example.com"
                required
                autoComplete="email"
              />
              <div className="invalid-feedback">Please enter a valid email address.</div>
            </div>
            
            <div className="d-grid mb-2">
              <button type="submit" className="btn btn-primary" id="submitBtn" disabled={isLoading} aria-label="Send Reset Link">
                {isLoading && <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>}
                <span>Send Reset Link</span>
              </button>
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* moddls */}
      <PasswordRest show={resetShow} handleClose={closeReset} data={email}/>
  </>
  )

}

export default PasswordForget