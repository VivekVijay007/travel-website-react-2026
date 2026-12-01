

import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-5">
      <div className="container">

        <div className="row g-4">

          {/* Brand */}
          <div className="col-lg-4 col-md-6">
            <h3 className="fw-bold text-primary mb-3">
              <i className="fa-solid fa-plane-departure me-2"></i>
              MyTravel
            </h3>

            <p className="text-white-50">
              Discover amazing destinations, explore beautiful places
              and make unforgettable memories with MyTravel.
            </p>

            <div className="d-flex gap-3 fs-4 mt-3">
              <a href="#" className="text-white">
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a href="#" className="text-white">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="text-white">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="text-white">
                <i className="fa-brands fa-youtube"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3">Quick Links</h5>

            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-white-50 text-decoration-none">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/Destination" className="text-white-50 text-decoration-none">Destinations</Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-white-50 text-decoration-none">About Us</Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-white-50 text-decoration-none">Contact</Link>
              </li>
              <li className="mb-2">
                <Link to={'/my-booking'} className="text-white-50 text-decoration-none">Book Now</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3">Support</h5>

            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/faq" className="text-white-50 text-decoration-none">FAQs</Link>
              </li>
              <li className="mb-2">
                <Link to="/help" className="text-white-50 text-decoration-none">Help Center</Link>
              </li>
              <li className="mb-2">
                <Link to="/privacy" className="text-white-50 text-decoration-none">Privacy Policy</Link>
              </li>
              <li className="mb-2">
                <Link to="/terms" className="text-white-50 text-decoration-none">Terms & Conditions</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold mb-3">Contact Us</h5>

            <p className="text-white-50">
              <i className="fa-solid fa-location-dot text-primary me-2"></i>
              Kerala, India
            </p>

            <p className="text-white-50">
              <i className="fa-solid fa-envelope text-primary me-2"></i>
              support@mytravel.com
            </p>

            <p className="text-white-50">
              <i className="fa-solid fa-phone text-primary me-2"></i>
              +91 98765 43210
            </p>
          </div>

        </div>

        <hr className="border-secondary my-4" />

        {/* Copyright */}
        <div className="row">
          <div className="col-md-6 text-center text-md-start">
            <p className="text-white-50 mb-0">
              © {new Date().getFullYear()} MyTravel. All Rights Reserved.
            </p>
          </div>

          <div className="col-md-6 text-center text-md-end">
            <p className="text-white-50 mb-0">
              Made with ❤️ for travellers
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
