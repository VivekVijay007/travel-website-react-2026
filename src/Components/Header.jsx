
import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <nav className="navbar bg-white shadow-sm py-3 fixed-top w-100">
      <div className="container d-flex flex-wrap align-items-center">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-3 text-primary" to="/">
          <i className="fa-solid fa-plane-departure me-2"></i>
          MyTravel
        </Link>

        {/* Navigation */}
        <ul className="navbar-nav flex-row mx-auto gap-4 mb-0">
          <li className="nav-item">
            <Link className="nav-link fw-semibold" to="/">Home</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link fw-semibold" to="/Destination">
              Destinations
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link fw-semibold" to="/about">About</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link fw-semibold" to="/contact">Contact</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link fw-semibold" to="/bookingDeatils">
              MyBookings
            </Link>
          </li>
        </ul>

        {/* Booking Button */}
        <div className="booking-btn">
          <Link
            to="/my-booking"
            className="btn btn-primary rounded-pill px-4 fw-semibold"
          >
            Book Now
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Header;
