
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import destinationData from '../assets/Data.json';
import Swal from 'sweetalert2';

function Booking() {

  // Receive selected destination
  const location = useLocation();
  const selectedDestination = location.state?.destination;

  // Booking State
  const [bookingData, setBookingData] = useState({
    destination: selectedDestination?.name || "",
    departureDate: "",
    returnDate: "",
    adults: 1,
    kids: 0,
    package: "Standard",
    fullName: "",
    email: "",
    phone: "",
    specialRequests: ""
  });

  // Find selected destination details
  const currentDestination = destinationData.destinations.find(
    item => item.name === bookingData.destination
  );

  // Calculate Price
  const adultPrice = currentDestination
    ? Number(currentDestination.price) * bookingData.adults
    : 0;

  const kidsPrice = currentDestination
    ? Number(currentDestination.price) * 0.5 * bookingData.kids
    : 0;

  const totalPrice = adultPrice + kidsPrice;

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Adults
  const increaseAdults = () => {
    setBookingData(prev => ({
      ...prev,
      adults: prev.adults + 1
    }));
  };

  const decreaseAdults = () => {
    setBookingData(prev => ({
      ...prev,
      adults: Math.max(1, prev.adults - 1)
    }));
  };

  // Kids
  const increaseKids = () => {
    setBookingData(prev => ({
      ...prev,
      kids: prev.kids + 1
    }));
  };

  const decreaseKids = () => {
    setBookingData(prev => ({
      ...prev,
      kids: Math.max(0, prev.kids - 1)
    }));
  };

  // Validate and proceed to Payment
  const handleBookingSubmit = (e) => {
    if (!bookingData.destination) {
      e.preventDefault();
      Swal.fire({
        title: "Destination Required!",
        text: "Please select a destination.",
        icon: "warning",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6"
      });
      return;
    }

    if (!bookingData.departureDate || !bookingData.returnDate) {
      e.preventDefault();
      Swal.fire({
        title: "Travel Dates Required!",
        text: "Please select departure and return dates.",
        icon: "warning",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6"
      });
      return;
    }

    if (bookingData.returnDate < bookingData.departureDate) {
      e.preventDefault();
      Swal.fire({
        title: "Invalid Date!",
        text: "Return date cannot be before departure date.",
        icon: "warning",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6"
      });
      return;
    }

    if (!bookingData.fullName || !bookingData.email || !bookingData.phone) {
      e.preventDefault();
      Swal.fire({
        title: "Incomplete Information!",
        text: "Please complete your personal information.",
        icon: "warning",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6"
      });
      return;
    }

    if (totalPrice <= 0) {
      e.preventDefault();
      Swal.fire({
        title: "Invalid Destination!",
        text: "Please select a valid destination.",
        icon: "warning",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6"
      });
      return;
    }
  };

  return (

    <div className="container py-5 mt-5">

      {/* Page Heading */}
      <div className="text-center mb-5">

        <span className="badge bg-primary rounded-pill px-3 py-2 mb-3">
          Start Your Journey
        </span>

        <h1 className="fw-bold display-5">
          Book Your <span className="text-primary">Trip</span>
        </h1>

        <p className="text-secondary">
          Fill in your details and get ready for an amazing journey.
        </p>

      </div>

      <div className="row g-4">

        {/* Booking Form */}
        <div className="col-lg-8">

          <div className="card border-0 shadow-sm rounded-4">

            <div className="card-body p-4 p-md-5">

              <form>

                {/* Travel Details */}
                <h4 className="fw-bold mb-4">
                  <i className="fa-solid fa-plane text-primary me-2"></i>
                  Travel Details
                </h4>

                <div className="row g-3">

                  {/* Destination */}
                  <div className="col-md-12">

                    <label className="form-label fw-semibold text-black">
                      Select Destination
                    </label>

                    <select
                      name="destination"
                      value={bookingData.destination}
                      onChange={handleChange}
                      className="form-select py-3"
                    >

                      <option value="" disabled>
                        Choose your destination
                      </option>

                      {destinationData.destinations.map(item => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}

                    </select>

                  </div>

                  {/* Departure Date */}
                  <div className="col-md-6">

                    <label className="form-label fw-semibold text-black">
                      Departure Date
                    </label>

                    <input
                      name="departureDate"
                      onChange={handleChange}
                      value={bookingData.departureDate}
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      className="form-control py-3"
                    />

                  </div>

                  {/* Return Date */}
                  <div className="col-md-6">

                    <label className="form-label fw-semibold text-black">
                      Return Date
                    </label>

                    <input
                      name="returnDate"
                      onChange={handleChange}
                      value={bookingData.returnDate}
                      type="date"
                      min={bookingData.departureDate || new Date().toISOString().split('T')[0]}
                      className="form-control py-3"
                    />

                  </div>

                  {/* Travellers */}
                  <div className="col-md-12">

                    <label className="form-label text-black fw-semibold">
                      Number of Travellers
                    </label>

                    <div className="border rounded-3 p-3">

                      {/* Adults */}
                      <div className="d-flex justify-content-between align-items-center mb-3">

                        <div>
                          <h6 className="fw-bold mb-1">Adults</h6>
                          <small className="text-secondary">Age 12+</small>
                        </div>

                        <div className="d-flex align-items-center gap-3">

                          <button
                            type="button"
                            onClick={decreaseAdults}
                            className="btn btn-outline-primary rounded-circle"
                          >
                            -
                          </button>

                          <h5 className="mb-0">
                            {bookingData.adults}
                          </h5>

                          <button
                            type="button"
                            onClick={increaseAdults}
                            className="btn btn-primary rounded-circle"
                          >
                            +
                          </button>

                        </div>

                      </div>

                      <hr />

                      {/* Kids */}
                      <div className="d-flex justify-content-between align-items-center">

                        <div>
                          <h6 className="fw-bold mb-1">Kids</h6>
                          <small className="text-secondary">Age 0–11</small>
                        </div>

                        <div className="d-flex align-items-center gap-3">

                          <button
                            type="button"
                            onClick={decreaseKids}
                            className="btn btn-outline-primary rounded-circle"
                          >
                            -
                          </button>

                          <h5 className="mb-0">
                            {bookingData.kids}
                          </h5>

                          <button
                            type="button"
                            onClick={increaseKids}
                            className="btn btn-primary rounded-circle"
                          >
                            +
                          </button>

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* Package */}
                  <div className="col-md-12">

                    <label className="form-label fw-semibold text-black">
                      Select Package
                    </label>

                    <select
                      name="package"
                      value={bookingData.package}
                      onChange={handleChange}
                      className="form-select py-3"
                    >
                      <option value="Standard">Standard</option>
                      <option value="Premium">Premium</option>
                      <option value="Luxury">Luxury</option>
                    </select>

                  </div>

                </div>

                <hr className="my-4" />

                {/* Personal Information */}
                <h4 className="fw-bold mb-4">
                  <i className="fa-solid fa-user text-primary me-2"></i>
                  Personal Information
                </h4>

                <div className="row g-3">

                  {/* Full Name */}
                  <div className="col-md-6">

                    <label className="text-black form-label fw-semibold">
                      Full Name
                    </label>

                    <input
                      name="fullName"
                      value={bookingData.fullName}
                      onChange={handleChange}
                      type="text"
                      className="form-control py-3"
                      placeholder="Enter your name"
                    />

                  </div>

                  {/* Email */}
                  <div className="col-md-6">

                    <label className="text-black form-label fw-semibold">
                      Email Address
                    </label>

                    <input
                      name="email"
                      value={bookingData.email}
                      onChange={handleChange}
                      type="email"
                      className="form-control py-3"
                      placeholder="Enter your email"
                    />

                  </div>

                  {/* Phone */}
                  <div className="col-md-12">

                    <label className="text-black form-label fw-semibold">
                      Phone Number
                    </label>

                    <input
                      name="phone"
                      value={bookingData.phone}
                      onChange={handleChange}
                      type="tel"
                      className="form-control py-3"
                      placeholder="Enter your phone number"
                    />

                  </div>

                  {/* Special Requests */}
                  <div className="col-md-12">

                    <label className="text-black form-label fw-semibold">
                      Special Requests (Optional)
                    </label>

                    <textarea
                      name="specialRequests"
                      value={bookingData.specialRequests}
                      onChange={handleChange}
                      className="form-control"
                      rows="4"
                      placeholder="Any special requirements?"
                    />

                  </div>

                </div>

                {/* Proceed to Payment */}
                <Link
                  to="/payment"
                  onClick={handleBookingSubmit}
                  state={{
                    bookingData,
                    destination: currentDestination,
                    totalPrice
                  }}
                  className="btn btn-primary btn-lg rounded-pill w-100 mt-4 fw-semibold text-decoration-none"
                >
                  Proceed to Payment
                  <i className="fa-solid fa-arrow-right ms-2"></i>
                </Link>

              </form>

            </div>

          </div>

        </div>

        {/* Booking Summary */}
        <div className="col-lg-4">

          <div className="card border-0 shadow-sm rounded-4 mb-4">

            <div className="card-body p-4">

              <h4 className="fw-bold mb-4">
                Booking Summary
              </h4>

              {/* Destination Image */}
              {currentDestination && (

                <div className="mb-4">

                  <img
                    src={currentDestination.image}
                    alt={currentDestination.name}
                    className="img-fluid rounded-3 mb-3"
                    style={{
                      width: "100%",
                      height: "160px",
                      objectFit: "cover"
                    }}
                  />

                  <h5 className="fw-bold">
                    {currentDestination.name}
                  </h5>

                  <p className="text-secondary small mb-2">
                    <i className="bi bi-geo-alt-fill"></i>
                    {' '}{currentDestination.location}
                  </p>

                  <h5 className="text-primary fw-bold">
                    ₹{Number(currentDestination.price).toLocaleString('en-IN')}
                    <small className="text-secondary fs-6"> / person</small>
                  </h5>

                </div>

              )}

              <hr />

              {/* Destination */}
              <div className="mb-3">

                <small className="text-secondary">
                  Destination
                </small>

                <h6 className="fw-bold">
                  {bookingData.destination || "Not Selected"}
                </h6>

              </div>

              {/* Departure Date */}
              <div className="mb-3">

                <small className="text-secondary">
                  Departure Date
                </small>

                <h6 className="fw-bold">
                  {bookingData.departureDate || "Not Selected"}
                </h6>

              </div>

              {/* Return Date */}
              <div className="mb-3">

                <small className="text-secondary">
                  Return Date
                </small>

                <h6 className="fw-bold">
                  {bookingData.returnDate || "Not Selected"}
                </h6>

              </div>

              {/* Adults */}
              <div className="mb-3">

                <small className="text-secondary">
                  Adults
                </small>

                <h6 className="fw-bold">
                  {bookingData.adults}
                </h6>

              </div>

              {/* Kids */}
              <div className="mb-3">

                <small className="text-secondary">
                  Kids
                </small>

                <h6 className="fw-bold">
                  {bookingData.kids}
                </h6>

              </div>

              {/* Package */}
              <div className="mb-3">

                <small className="text-secondary">
                  Package
                </small>

                <h6 className="fw-bold">
                  {bookingData.package}
                </h6>

              </div>

              <hr />

              {/* Price Breakdown */}
              <h6 className="fw-bold mb-3">Price Details</h6>

              <div className="d-flex justify-content-between mb-2">

                <span className="text-secondary">
                  Adults ({bookingData.adults})
                </span>

                <span className="fw-semibold">
                  ₹{adultPrice.toLocaleString('en-IN')}
                </span>

              </div>

              <div className="d-flex justify-content-between mb-3">

                <span className="text-secondary">
                  Kids ({bookingData.kids} × 50%)
                </span>

                <span className="fw-semibold">
                  ₹{kidsPrice.toLocaleString('en-IN')}
                </span>

              </div>

              <hr />

              {/* Total Price */}
              <div className="d-flex justify-content-between align-items-center">

                <h5 className="fw-bold mb-0">Total Price</h5>

                <h4 className="text-primary fw-bold mb-0">
                  ₹{totalPrice.toLocaleString('en-IN')}
                </h4>

              </div>

              <p className="text-secondary small mt-3 mb-0">
                Kids are charged 50% of the adult price.
              </p>

            </div>

          </div>

          {/* Support Card */}
          <div className="card bg-primary text-white border-0 rounded-4">

            <div className="card-body p-4">

              <i className="fa-solid fa-headset fs-1 mb-3"></i>

              <h4 className="fw-bold">
                Need Help?
              </h4>
 
              <p className="mb-3">
                Have questions about your trip? Our travel team is
                ready to help you.
              </p>

              <Link
                to="/contact"
                className="btn btn-light text-primary rounded-pill px-4 fw-semibold"
              >
                Contact Us
              </Link>

            </div>

          </div>

        </div>

      </div>
      
    </div>
  );
}

export default Booking;

