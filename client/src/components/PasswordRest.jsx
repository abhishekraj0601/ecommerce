import React, { useState, useEffect ,useContext } from 'react'
import { Button, Modal, Form, Spinner } from 'react-bootstrap'
import { toast } from 'react-toastify'
import axios from 'axios'
import { StatusContext } from '../context/StatusContext'


const API_URL = import.meta.env.VITE_API_URL

function PasswordRest( {show, handleClose , data} ) {
    const { isLoading} = useContext(StatusContext)

    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [formdata, setFormData] = useState({
        otp : '',
        email : '',
        password : '',
        confirmPassword : ''
    })

    // Synchronize email from the data prop
    useEffect(() => {
        if (data) {
            setFormData(prev => ({ ...prev, email: data }));
        }
    }, [data]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name] : value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!formdata.otp.trim()) return toast.error("OTP is required")
        if (formdata.password.length < 8) return toast.error("Password must be at least 8 characters")
        if (formdata.password !== formdata.confirmPassword) return toast.error("Passwords do not match")

        setLoading(true)
        try {
            const res = await axios.post(`${API_URL}/reset-password`, formdata, { withCredentials: true })
            toast.success(res.data.message || "Password updated successfully");
            handleClose()
            setFormData({
                otp : '',
                email : '',
                password : '',
                confirmPassword : ''
            })
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Invalid OTP or request expired")
        } finally {
            setLoading(false)
        }
    }

  return (
   <Modal show={show} onHide={handleClose} centered backdrop="static">
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold">Create New Password</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <p className="text-muted small mb-4">
                We've sent a verification code to <strong>{data}</strong>. Please enter it below to reset your password.
            </p>
            
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold text-muted text-uppercase">Verification Code</Form.Label>
                    <Form.Control
                        type="text"
                        name="otp"
                        placeholder="6-digit code"
                        value={formdata.otp}
                        onChange={handleChange}
                        className="form-input text-center fw-bold fs-4"
                        maxLength={6}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold text-muted text-uppercase">New Password</Form.Label>
                    <div className="position-relative">
                        <Form.Control
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Min. 8 characters"
                            value={formdata.password}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                        <button 
                            type="button" 
                            className="btn position-absolute top-50 end-0 translate-middle-y border-0 text-muted"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                        </button>
                    </div>
                </Form.Group>

                <Form.Group className="mb-4">
                    <Form.Label className="small fw-semibold text-muted text-uppercase">Confirm New Password</Form.Label>
                    <Form.Control
                        type="password"
                        name="confirmPassword"
                        placeholder="Repeat new password"
                        value={formdata.confirmPassword}
                        onChange={handleChange}
                        className="form-input"
                        required
                    />
                </Form.Group>

                <div className="d-grid">
                    <button type="submit" className="btn-primary-auth" disabled={isLoading || loading}>
                        {loading ? (
                            <><Spinner as="span" animation="border" size="sm" className="me-2" /> Resetting...</>
                        ) : "Update Password"}
                    </button>
                </div>
            </Form>
        </Modal.Body>
        <Modal.Footer className="border-0 pt-0 justify-content-center">
            <p className="small text-muted mb-0">
                Didn't receive a code? <button type="button" disabled={isLoading} className="btn btn-link p-0 small text-decoration-none fw-bold">Resend OTP</button>
            </p>
        </Modal.Footer>
      </Modal>
  )
}

export default PasswordRest