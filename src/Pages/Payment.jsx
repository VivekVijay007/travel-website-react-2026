
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { saveBillApi } from '../Service/apiService';
import Swal from 'sweetalert2';
function Payment() {

  const location = useLocation();
  const navigate = useNavigate();

  // Receive booking data from Booking.jsx
  const { bookingData, destination, totalPrice } = location.state || {};

  const [loading, setLoading] = useState(false);
  const [terms, setTerms] = useState(false);

  // Handle Confirm Payment
  const handleConfirmPayment = async () => {

    if (!bookingData) {
      Swal.fire({
        title: "Booking Not Found!",
        text: "Booking details not found!",
        icon: "warning",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6"
      });
      navigate('/booking');
      return;
    }

    if (!terms) {
      Swal.fire({
        title: "Terms & Conditions Required!",
        text: "Please accept the terms and conditions.",
        icon: "warning",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6"
      });
      return;
    }

    try {

      setLoading(true);

      // Prepare booking details for Bill API
      const billData = {
        ...bookingData,
        destinationDetails: destination,
        totalPrice: totalPrice,
        bookingDate: new Date().toISOString(),
        status: "Confirmed"
      };

      // Save booking into JSON Server
      const response = await saveBillApi(billData);

      console.log("Bill saved successfully:", response);

      Swal.fire({
        title: "Booking Confirmed!",
        text: "Your booking has been confirmed successfully!",
        icon: "success",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6"
      });

      navigate('/');

    } catch (error) {

      console.error("Error saving bill:", error);

      Swal.fire({
        title: "Booking Failed!",
        text: "Booking failed. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
        confirmButtonColor: "#d33"
      });

    } finally {

      setLoading(false);

    }
  };

  // Handle missing booking data
  if (!bookingData) {
    return (
      <div className="container text-center py-5 mt-5">

        <h3 className="fw-bold">
          Booking Details Not Found
        </h3>

        <p className="text-secondary">
          Please complete your booking first.
        </p>

        <button
          onClick={() => navigate('/booking')}
          className="btn btn-primary rounded-pill px-4"
        >
          Go to Booking
        </button>

      </div>
    );
  }

  // Calculate price breakdown
  const adultPrice =
    Number(destination?.price || 0) *
    Number(bookingData.adults);

  const kidsPrice =
    Number(destination?.price || 0) *
    0.5 *
    Number(bookingData.kids);

  return (
    <>

      <div className="container py-5 mt-4">

        {/* Heading */}
        <div className="text-center mb-5">

          <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3">
            <i className="bi bi-shield-lock-fill me-2"></i>
            Secure Checkout
          </span>

          <h1 className="display-5 fw-bold">
            Complete Your <span className="text-primary">Payment</span>
          </h1>

          <p className="text-secondary">
            You're just one step away from your dream vacation!
          </p>

        </div>

        <div className="row g-4">

          {/* Payment Form */}
          <div className="col-lg-7">

            <div className="card border-0 shadow-sm rounded-4 p-4">

              <h4 className="fw-bold mb-4">
                <i className="bi bi-credit-card text-primary me-2"></i>
                Payment Method
              </h4>

              {/* Payment Options */}
              <div className="row g-3 mb-4">

                <div className="col-md-4">

                  <div className="border border-primary rounded-3 p-3 text-center">

                    <i className="bi bi-credit-card-2-front fs-2 text-primary"></i>

                    <p className="fw-semibold mb-0 mt-2">
                      Credit Card
                    </p>

                  </div>

                </div>

              </div>

              {/* Card Details */}
              <h5 className="fw-bold mb-3">
                Card Details
              </h5>

              <form onSubmit={(e) => {
                e.preventDefault();
                handleConfirmPayment();
              }}>

                <div className="mb-3">

                  <label className="form-label fw-semibold">
                    Cardholder Name
                  </label>

                  <input
                    type="text"
                    className="form-control p-3"
                    placeholder="Name on card"
                    required
                  />

                </div>

                <div className="mb-3">

                  <label className="form-label fw-semibold">
                    Card Number
                  </label>

                  <input
                    type="text"
                    className="form-control p-3"
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                    required
                  />

                </div>

                <div className="row g-3">

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      Expiry Date
                    </label>

                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="MM/YY"
                      maxLength="5"
                      required
                    />

                  </div>

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      CVV
                    </label>

                    <input
                      type="password"
                      className="form-control p-3"
                      placeholder="123"
                      maxLength="4"
                      required
                    />

                  </div>

                </div>

                {/* Billing Address */}
                <h5 className="fw-bold mt-4 mb-3">
                  Billing Information
                </h5>

                <div className="mb-3">

                  <label className="form-label fw-semibold">
                    Full Address
                  </label>

                  <input
                    type="text"
                    className="form-control p-3"
                    placeholder="Enter your billing address"
                    required
                  />

                </div>

                <div className="row g-3">

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      City
                    </label>

                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="City"
                      required
                    />

                  </div>

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      PIN Code
                    </label>

                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="PIN Code"
                      required
                    />

                  </div>

                </div>

                {/* Terms */}
                <div className="form-check mt-4">

                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="terms"
                    checked={terms}
                    onChange={(e) => setTerms(e.target.checked)}
                  />

                  <label
                    className="form-check-label text-secondary"
                    htmlFor="terms"
                  >
                    I agree to the terms and conditions.
                  </label>

                </div>

                {/* Confirm Payment */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary btn-lg w-100 rounded-pill mt-4"
                >

                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-lock-fill me-2"></i>
                      Confirm Payment - ₹{Number(totalPrice).toLocaleString('en-IN')}
                    </>
                  )}

                </button>

              </form>

              <div className="text-center mt-3">

                <small className="text-secondary">
                  <i className="bi bi-shield-check text-success me-1"></i>
                  Your payment information is protected.
                </small>

              </div>

            </div>

          </div>

          {/* Booking Summary */}
          <div className="col-lg-5">

            <div className="card border-0 shadow-sm rounded-4 p-4">

              <h4 className="fw-bold mb-4">
                Booking Summary
              </h4>

              {/* Destination Image */}
              <img
                src={destination?.image}
                alt={bookingData.destination}
                className="img-fluid rounded-3 mb-3"
                style={{
                  height: '220px',
                  width: '100%',
                  objectFit: 'cover'
                }}
              />

              <h5 className="fw-bold">
                {bookingData.destination}
              </h5>

              <p className="text-secondary">
                <i className="bi bi-geo-alt-fill me-2"></i>
                {destination?.location}
              </p>

              <hr />

              {/* Travel Dates */}
              <div className="d-flex justify-content-between mb-3">

                <span className="text-secondary">
                  Departure
                </span>

                <span className="fw-semibold">
                  {bookingData.departureDate}
                </span>

              </div>

              <div className="d-flex justify-content-between mb-3">

                <span className="text-secondary">
                  Return
                </span>

                <span className="fw-semibold">
                  {bookingData.returnDate}
                </span>

              </div>

              {/* Guests */}
              <div className="d-flex justify-content-between mb-3">

                <span className="text-secondary">
                  Adults
                </span>

                <span className="fw-semibold">
                  {bookingData.adults}
                </span>

              </div>

              <div className="d-flex justify-content-between mb-3">

                <span className="text-secondary">
                  Kids
                </span>

                <span className="fw-semibold">
                  {bookingData.kids}
                </span>

              </div>

              <div className="d-flex justify-content-between mb-3">

                <span className="text-secondary">
                  Package
                </span>

                <span className="fw-semibold">
                  {bookingData.package}
                </span>

              </div>

              <hr />

              {/* Price Details */}
              <h6 className="fw-bold mb-3">
                Price Details
              </h6>

              <div className="d-flex justify-content-between mb-3">

                <span className="text-secondary">
                  Adults ({bookingData.adults})
                </span>

                <span>
                  ₹{adultPrice.toLocaleString('en-IN')}
                </span>

              </div>

              <div className="d-flex justify-content-between mb-3">

                <span className="text-secondary">
                  Kids ({bookingData.kids} × 50%)
                </span>

                <span>
                  ₹{kidsPrice.toLocaleString('en-IN')}
                </span>

              </div>

              <div className="d-flex justify-content-between mb-3">

                <span className="text-secondary">
                  Package Price
                </span>

                <span>
                  ₹{Number(destination?.price || 0).toLocaleString('en-IN')} / person
                </span>

              </div>

              <hr />

              {/* Total */}
              <div className="d-flex justify-content-between align-items-center">

                <h5 className="fw-bold mb-0">
                  Total Amount
                </h5>

                <h4 className="fw-bold text-primary mb-0">
                  ₹{Number(totalPrice).toLocaleString('en-IN')}
                </h4>

              </div>

              <div className="bg-success-subtle rounded-3 p-3 mt-4">

                <i className="bi bi-check-circle-fill text-success me-2"></i>

                <span className="text-success fw-semibold">
                  Best price guaranteed!
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}

export default Payment;

