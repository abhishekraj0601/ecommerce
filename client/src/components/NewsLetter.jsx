import React from 'react'

function NewsLetter() {
  return (
     <section class="container mb-5">
      <div class="newsletter-box">
        <h3 class="fw-bold mb-2">Stay in the Loop</h3>
        <p class="text-light opacity-75 mb-4">Get early access to drops, exclusive offers, and style guides.</p>
        <div class="row justify-content-center g-2">
          <div class="col-md-6 col-lg-5">
            <div class="input-group">
              <input type="email" class="form-control newsletter-input" placeholder="Enter your email"/>
              <button class="btn btn-primary-modern px-4" type="button">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsLetter