import React from 'react'

function Footer() {
  return (
   <footer>
    <div class="container">
      <div class="row g-4">
        <div class="col-md-4">
          <div class="brand mb-3"><i class="bi bi-bag-check-fill me-2"></i>LuxeCarry</div>
          <p class="small opacity-75">Premium bags engineered for modern lifestyles. Designed in NYC, shipped worldwide.</p>
          <div class="d-flex gap-3 mt-3">
            <a href="#"><i class="bi bi-instagram fs-5"></i></a>
            <a href="#"><i class="bi bi-twitter-x fs-5"></i></a>
            <a href="#"><i class="bi bi-tiktok fs-5"></i></a>
            <a href="#"><i class="bi bi-pinterest fs-5"></i></a>
          </div>
        </div>
        <div class="col-6 col-md-2">
          <h6 class="text-white fw-bold mb-3">Shop</h6>
          <ul class="list-unstyled small">
            <li class="mb-2"><a href="#">Backpacks</a></li>
            <li class="mb-2"><a href="#">Totes & Hobos</a></li>
            <li class="mb-2"><a href="#">Crossbody</a></li>
            <li class="mb-2"><a href="#">Travel & Duffel</a></li>
          </ul>
        </div>
        <div class="col-6 col-md-2">
          <h6 class="text-white fw-bold mb-3">Company</h6>
          <ul class="list-unstyled small">
            <li class="mb-2"><a href="#">About Us</a></li>
            <li class="mb-2"><a href="#">Sustainability</a></li>
            <li class="mb-2"><a href="#">Careers</a></li>
            <li class="mb-2"><a href="#">Press</a></li>
          </ul>
        </div>
        <div class="col-md-4">
          <h6 class="text-white fw-bold mb-3">Help & Support</h6>
          <ul class="list-unstyled small">
            <li class="mb-2"><a href="#">Shipping & Returns</a></li>
            <li class="mb-2"><a href="#">FAQs</a></li>
            <li class="mb-2"><a href="#">Size Guide</a></li>
            <li class="mb-2"><a href="#">Contact Support</a></li>
          </ul>
        </div>
      </div>
      {/* <hr class="my-4" style="border-color: #334155;"> */}
      <div class="d-flex flex-column flex-md-row justify-content-between align-items-center small opacity-75">
        <p class="mb-0">&copy; 2026 LuxeCarry Inc. All rights reserved.</p>
        <div class="d-flex gap-3 mt-2 mt-md-0">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
  )
}

export default Footer