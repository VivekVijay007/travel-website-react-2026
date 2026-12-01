
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="container-fluid bg-light py-5 mt-5">
        <div className="container py-5">

          <div className="row align-items-center g-5">

            {/* Left Content */}
            <div className="col-lg-6">

              <span className="badge bg-primary rounded-pill px-3 py-2 mb-3">
                Explore the World
              </span>

              <h1 className="display-3 fw-bold mb-4">
                Discover Your Next
                <span className="text-primary"> Adventure</span>
              </h1>

              <p className="fs-5 text-secondary mb-4">
                Explore beautiful destinations, experience different
                cultures and create unforgettable memories.
                Your dream vacation starts here!
              </p>

              <div className="d-flex gap-3 flex-wrap">
                <Link to="/Destination" className="btn btn-primary btn-lg rounded-pill px-4">
                  Explore Destinations
                  <i className="fa-solid fa-arrow-right ms-2"></i>
                </Link>

                <Link to="/about" className="btn btn-outline-primary btn-lg rounded-pill px-4">
                  Learn More
                </Link>
              </div>

              {/* Travel Statistics */}
              <div className="row mt-5">

                <div className="col-4">
                  <h3 className="fw-bold text-primary">100+</h3>
                  <p className="text-secondary">Destinations</p>
                </div>

                <div className="col-4">
                  <h3 className="fw-bold text-primary">5K+</h3>
                  <p className="text-secondary">Happy Travellers</p>
                </div>

                <div className="col-4">
                  <h3 className="fw-bold text-primary">4.9</h3>
                  <p className="text-secondary">Rating</p>
                </div>

              </div>

            </div>

            {/* Right Image */}
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000"
                alt="Beautiful travel destination"
                className="img-fluid rounded-4 shadow-lg w-100"
                style={{ height: '450px', objectFit: 'cover' }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="container py-5">

        <div className="text-center mb-5">
          <span className="text-primary fw-bold">EXPLORE PLACES</span>
          <h2 className="fw-bold mt-2">Popular Destinations</h2>
          <p className="text-secondary">
            Discover the most popular places around the world.
          </p>
        </div>

        <div className="row g-4">

          {/* Destination 1 */}
          <div className="col-lg-4 col-md-6">
            <div className="card border-0 shadow h-100">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700"
                className="card-img-top"
                alt="Mountain destination"
                style={{ height: '230px', objectFit: 'cover' }}
              />

              <div className="card-body">
                <h5 className="fw-bold">Switzerland</h5>
                <p className="text-secondary">
                  Explore beautiful mountains and amazing landscapes.
                </p>
                <Link to="/Destination" className="btn btn-outline-primary rounded-pill">
                  Explore More
                </Link>
              </div>
            </div>
          </div>

          {/* Destination 2 */}
          <div className="col-lg-4 col-md-6">
            <div className="card border-0 shadow h-100">
              <img
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700"
                className="card-img-top"
                alt="Dubai"
                style={{ height: '230px', objectFit: 'cover' }}
              />

              <div className="card-body">
                <h5 className="fw-bold">Dubai</h5>
                <p className="text-secondary">
                  Experience luxury, shopping and modern architecture.
                </p>
                <Link to="/Destination" className="btn btn-outline-primary rounded-pill">
                  Explore More
                </Link>
              </div>
            </div>
          </div>

          {/* Destination 3 */}
          <div className="col-lg-4 col-md-6">
            <div className="card border-0 shadow h-100">
              <img
                src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=700"
                className="card-img-top"
                alt="Bali"
                style={{ height: '230px', objectFit: 'cover' }}
              />

              <div className="card-body">
                <h5 className="fw-bold">Bali</h5>
                <p className="text-secondary">
                  Enjoy tropical beaches and peaceful nature.
                </p>
                <Link to="/Destination" className="btn btn-outline-primary rounded-pill">
                  Explore More
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Home;
