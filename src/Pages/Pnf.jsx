
import React from 'react';
import { Link } from 'react-router-dom';

function Pnf() {
  return (
    <div className="container-fluid bg-light min-vh-100 d-flex align-items-center justify-content-center">

      <div className="container text-center py-5">

        {/* 404 Illustration */}
        <div className="mb-4">
          <i className="fa-solid fa-plane-slash text-primary display-1"></i>
        </div>

        {/* Error Number */}
        <h1 className="display-1 fw-bold text-primary">
          404
        </h1>

        {/* Heading */}
        <h2 className="fw-bold mb-3">
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p className="text-secondary fs-5 mx-auto mb-4" style={{ maxWidth: '550px' }}>
          Looks like you've taken a wrong turn on your journey!
          The page you're looking for doesn't exist or may have been moved.
        </p>

        {/* Buttons */}
        <div className="d-flex justify-content-center gap-3 flex-wrap">

          <Link
            to="/"
            className="btn btn-primary btn-lg rounded-pill px-4"
          >
            <i className="fa-solid fa-house me-2"></i>
            Back to Home
          </Link>

          <Link
            to="/destinations"
            className="btn btn-outline-primary btn-lg rounded-pill px-4"
          >
            Explore Destinations
            <i className="fa-solid fa-arrow-right ms-2"></i>
          </Link>

        </div>

        {/* Brand */}
        <div className="mt-5">
          <h4 className="fw-bold text-primary">
            <i className="fa-solid fa-plane-departure me-2"></i>
            MyTravel
          </h4>
          <p className="text-secondary small">
            Your journey starts here!
          </p>
        </div>

      </div>
    </div>
  );
}

export default Pnf;
