
import React from 'react'
import { Link } from 'react-router-dom';

function About() {
  return (
    <>


      <div className="container py-5">

        {/* About Hero */}
        <div className="row align-items-center g-5 mb-5">

          <div className="col-lg-6">
            <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3">
              <i className="bi bi-airplane-fill me-2"></i>
              About Us
            </span>

            <h1 className="display-3 fw-bold mb-3">
              Welcome to <span className="text-primary">TravelGo</span>
            </h1>

            <h4 className="text-secondary mb-4">
              Your trusted travel partner for unforgettable journeys around the world.
            </h4>

            <p className="text-secondary fs-5">
              At TravelGo, we believe travel is more than just a trip.
              It's an experience, a story and a way to discover the world.
              We help you explore stunning destinations, plan your perfect
              getaway and create memories that last a lifetime.
            </p>

            <Link
              to="/Destination"
              className="btn btn-primary btn-lg rounded-pill px-4 mt-3"
            >
              Explore Destinations
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>
            

          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1518837695005-2083093ee35b"
              alt="Beautiful travel destination"
              className="img-fluid rounded-4 shadow"
              style={{
                height: '420px',
                width: '100%',
                objectFit: 'cover'
              }}
            />
          </div>

        </div>

        {/* Mission and Vision */}
        <div className="row align-items-center g-4 py-5">

          <div className="col-lg-4">
            <img
              src="https://images.unsplash.com/photo-1472396961693-142e6e269027"
              alt="Travel adventure"
              className="img-fluid rounded-4 shadow-sm"
              style={{
                height: '250px',
                width: '100%',
                objectFit: 'cover'
              }}
            />
          </div>

          <div className="col-lg-4">
            <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3">
              <i className="bi bi-star me-2"></i>
              Our Mission
            </span>

            <h3 className="fw-bold">
              To inspire and enable people to explore the world.
            </h3>

            <p className="text-secondary mt-3">
              We aim to make travel simple, affordable and enjoyable
              for everyone, everywhere.
            </p>
          </div>

          <div className="col-lg-4 border-start ps-lg-4">
            <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3">
              <i className="bi bi-heart-fill me-2"></i>
              Our Vision
            </span>

            <h3 className="fw-bold">
              A world where everyone can travel freely.
            </h3>

            <p className="text-secondary mt-3">
              We envision a connected world, where travel brings
              people closer, builds understanding and spreads happiness.
            </p>
          </div>

        </div>

        {/* Statistics */}
        <div className="bg-primary-subtle rounded-4 p-4 mt-4">
          <div className="row text-center g-4">

            <div className="col-md-3">
              <i className="bi bi-globe fs-1 text-primary"></i>
              <h2 className="fw-bold mt-2">100+</h2>
              <p className="text-secondary mb-0">Destinations</p>
            </div>

            <div className="col-md-3">
              <i className="bi bi-people-fill fs-1 text-primary"></i>
              <h2 className="fw-bold mt-2">1M+</h2>
              <p className="text-secondary mb-0">Happy Travelers</p>
            </div>

            <div className="col-md-3">
              <i className="bi bi-shield-check fs-1 text-primary"></i>
              <h5 className="fw-bold mt-3">Trusted & Secure</h5>
              <p className="text-secondary mb-0">Your Safety, Our Priority</p>
            </div>

            <div className="col-md-3">
              <i className="bi bi-headset fs-1 text-primary"></i>
              <h5 className="fw-bold mt-3">24/7 Support</h5>
              <p className="text-secondary mb-0">Always Here to Help</p>
            </div>

          </div>
        </div>

      </div>


    </>
  )
}

export default About
