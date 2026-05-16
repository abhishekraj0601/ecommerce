import React from 'react'
import NewsLetter from '../components/NewsLetter'
const API_URL = import.meta.env.VITE_API_URL
import axios from 'axios';
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';


function Contact() {
  const { currentUser, updateUser, isLoading } = useContext(AuthContext)
  const [Loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [reviewData, setReviewData] = useState({
    rating: '',
    review: ''
  })

  const handleChange = (e) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value
    })
  }
  const handleReviewChange = (e) => {
    setReviewData({
      ...reviewData,
      [e.target.name]: e.target.value
    })
  }

  const handleCotactSubmit = (e) => {
    e.preventDefault()
    if (!contactData.name.trim() || !contactData.email.trim() || !contactData.subject.trim() || !contactData.message.trim()) return toast.error('All fields are required')
    if (!currentUser) return toast.error('Please Login First')
    setLoading(true)
    axios.post(`${API_URL}/contact`, contactData, { withCredentials: true })
      .then(res => {
        console.log(res.data);
        setContactData({
          name: '',
          email: '',
          subject: '',
          message: ''
        })
        toast.success(res.data.message);
      })
      .catch(error => {
        console.log(error);
        toast.error(error.response?.data?.message || error.response?.data?.error || "Something went wrong");
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const handleReviewSubmit = (e) => {
    e.preventDefault()
    if (!reviewData.rating || !reviewData.review.trim()) return toast.error('All fields are required')
    if (!currentUser) return toast.error('Please Login First')
    setLoading(true)
    axios.post(`${API_URL}/review`, reviewData, { withCredentials: true })
      .then(res => {
        console.log(res.data);
        setReviewData({
          rating: '',
          review: ''
        })
        toast.success(res.data.message);
      })
      .catch(error => {
        console.log(error);
        toast.error(error.response?.data?.message || error.response?.data?.error || "Something went wrong");
      })
      .finally(() => {
        setLoading(false)
      })
  }

  return (
    <>
      <main className="container py-2">
        <div className="text-center mb-5">
          <h1 className="fw-bold mb-2">Get in Touch</h1>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>Have questions about an order, need styling advice, or want to share your experience? We're here to help.</p>
        </div>

        <div className="row g-4">
          {/* 🔹 Left: Forms */}
          <div className="col-lg-7">
            {/* Contact Form */}
            <div className="settings-card">
              <h3 className="card-title"><i className="bi bi-chat-dots text-primary"></i> Send us a Message</h3>
              <form onSubmit={handleCotactSubmit} className="row g-3" noValidate>
                <div className="col-md-6">
                  <label htmlFor="c-name" className="form-label">Full Name <span className="text-danger">*</span></label>
                  <input type="text" id="c-name" name="name" onChange={handleChange} value={contactData.name} className="form-lc" placeholder="Jane Doe" required autoComplete="name" />
                </div>
                <div className="col-md-6">
                  <label htmlFor="c-email" className="form-label">Email Address <span className="text-danger">*</span></label>
                  <input type="email" id="c-email" name="email" onChange={handleChange} value={contactData.email} className="form-lc" placeholder="jane@example.com" required autoComplete="email" />
                </div>
                <div className="col-12">
                  <label htmlFor="c-subject" className="form-label">Subject <span className="text-danger">*</span></label>
                  <input type="text" id="c-subject" name="subject" onChange={handleChange} value={contactData.subject} className="form-lc" placeholder="Order inquiry, collaboration, feedback..." required />
                </div>
                <div className="col-12">
                  <label htmlFor="c-message" className="form-label">Message</label>
                  <textarea id="c-message" className="form-lc" name="message" onChange={handleChange} value={contactData.message} rows="4" placeholder="How can we help you today?"></textarea>
                </div>
                <div className="col-12 text-end mt-2">
                  <button type="submit" disabled={Loading} className="btn-primary-lc"><i className="bi bi-send"></i> Send Message</button>
                </div>
              </form>
            </div>

            {/* Review Field */}
            <div className="settings-card mt-4">
              <h3 className="card-title"><i className="bi bi-star text-warning"></i> Share Your Experience</h3>
              <form onSubmit={handleReviewSubmit} className="row g-3" noValidate>
                <div className="col-12">
                  <label className="form-label">Overall Rating</label>
                  <div className="star-rating" role="radiogroup" aria-label="Product rating">
                    <input type="radio" id="star5" name="review-rating" value="5"  required /><label htmlFor="star5" title="5 stars"><i className="bi bi-star-fill"></i></label>
                    <input type="radio" id="star4" name="review-rating" value="4" /><label htmlFor="star4" title="4 stars"><i className="bi bi-star-fill"></i></label>
                    <input type="radio" id="star3" name="review-rating" value="3" /><label htmlFor="star3" title="3 stars"><i className="bi bi-star-fill"></i></label>
                    <input type="radio" id="star2" name="review-rating" value="2" /><label htmlFor="star2" title="2 stars"><i className="bi bi-star-fill"></i></label>
                    <input type="radio" id="star1" name="review-rating" value="1" /><label htmlFor="star1" title="1 star"><i className="bi bi-star-fill"></i></label>
                  </div>
                </div>
                <div className="col-12">
                  <label htmlFor="review-text" className="form-label">Your Review</label>
                  <textarea id="review-text" name="review" onChange={handleReviewChange} value={reviewData.review} className="form-lc" rows="3" placeholder="Tell us what you loved, or how we can improve..."></textarea>
                </div>
                <div className="col-12 d-flex justify-content-between align-items-center mt-2">
                  <small className="text-muted"><i className="bi bi-shield-check me-1"></i>Verified customers only</small>
                  <button type="submit" className="btn-primary-lc"><i className="bi bi-check-circle"></i> Submit Review</button>
                </div>
              </form>
            </div>
          </div>

          {/* 🔹 Right: Contact Info & Map */}
          <div className="col-lg-5">
            <div className="settings-card">
              <h3 className="card-title mb-4"><i className="bi bi-geo-alt text-primary"></i> Contact Details</h3>

              <div className="info-item">
                <div className="info-icon"><i className="bi bi-geo-alt-fill"></i></div>
                <div>
                  <div className="info-title m-0">Visit Our Studio</div>
                  <p className="info-text">124 Maplewood Drive, Suite 4B<br />Brooklyn, NY 11201</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><i className="bi bi-envelope-fill"></i></div>
                <div>
                  <div className="info-title m-0">Email Us</div>
                  <p className="info-text">hello@luxecarry.com<br />support@luxecarry.com</p>
                </div>
              </div>

              <div className="info-item mb-0">
                <div className="info-icon"><i className="bi bi-telephone-fill"></i></div>
                <div>
                  <div className="info-title m-0">Call Us</div>
                  <p className="info-text">Mon–Fri, 9AM–6PM EST<br />+1 (555) 012-3456</p>
                </div>
              </div>

              <hr className="my-4" />
              <h6 className="fw-bold mb-3">Follow Our Journey</h6>
              <div className="social-grid">
                <a href="#" className="social-link" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
                <a href="#" className="social-link" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
                <a href="#" className="social-link" aria-label="TikTok"><i className="bi bi-tiktok"></i></a>
                <a href="#" className="social-link" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>
              </div>
            </div>

            <div className="map-placeholder mt-4">
              <div className="text-center position-relative z-1">
                <i className="bi bi-map fs-2 mb-2 d-block"></i>
                <span>Interactive Map Loads Here</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <NewsLetter />
    </>
  )
}

export default Contact