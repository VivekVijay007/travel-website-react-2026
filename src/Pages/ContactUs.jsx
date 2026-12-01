
import React from 'react'
import { Link } from 'react-router-dom';

function Contact() {
  return (
    <>


      <div className="container py-5">

        {/* Heading */}
        <div className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3">
            <i className="fa-solid fa-headset me-2"></i>
            Contact Us
          </span>

          <h1 className="display-4 fw-bold">
            Let's Get In <span className="text-primary">Touch</span>
          </h1>

          <p className="text-secondary fs-5">
            Have questions or need help planning your next trip?
            We're here to help you!
          </p>
        </div>

        <div className="row g-4">

          {/* Contact Information */}
          <div className="col-lg-5">

            <div className="bg-primary text-white rounded-4 p-4 p-md-5 h-100">

              <h3 className="fw-bold mb-3">
                Contact Information
              </h3>

              <p className="text-white-50 mb-5">
                Feel free to reach out to us. Our travel experts
                are always ready to help you plan your dream vacation.
              </p>

              {/* Phone */}
              <div className="d-flex align-items-center mb-4">
                <div className="bg-white text-primary rounded-3 p-3 me-3">
                  <i className="fa-solid fa-phone fs-4"></i>
                </div>

                <div>
                  <h6 className="fw-bold mb-1">Phone Number</h6>
                  <p className="text-white-50 mb-0">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="d-flex align-items-center mb-4">
                <div className="bg-white text-primary rounded-3 p-3 me-3">
                  <i className="fa-solid fa-envelope fs-4"></i>
                </div>

                <div>
                  <h6 className="fw-bold mb-1">Email Address</h6>
                  <p className="text-white-50 mb-0">
                    support@travelgo.com
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="d-flex align-items-center mb-4">
                <div className="bg-white text-primary rounded-3 p-3 me-3">
                  <i className="fa-solid fa-location-dot fs-4"></i>
                </div>

                <div>
                  <h6 className="fw-bold mb-1">Our Location</h6>
                  <p className="text-white-50 mb-0">
                    Kerala, India
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="d-flex align-items-center mb-5">
                <div className="bg-white text-primary rounded-3 p-3 me-3">
                  <i className="fa-solid fa-clock fs-4"></i>
                </div>

                <div>
                  <h6 className="fw-bold mb-1">Working Hours</h6>
                  <p className="text-white-50 mb-0">
                    Monday - Saturday, 9 AM - 6 PM
                  </p>
                </div>
              </div>

              <hr className="border-light opacity-50" />

              {/* Social Media */}
              <h5 className="fw-bold mb-3">Follow Us</h5>

              <div className="d-flex gap-3">
                <a href="#" className="text-white fs-4">
                  <i className="fa-brands fa-facebook"></i>
                </a>

                <a href="#" className="text-white fs-4">
                  <i className="fa-brands fa-instagram"></i>
                </a>

                <a href="#" className="text-white fs-4">
                  <i className="fa-brands fa-x-twitter"></i>
                </a>

                <a href="#" className="text-white fs-4">
                  <i className="fa-brands fa-youtube"></i>
                </a>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">

            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 h-100">

              <h3 className="fw-bold mb-2">
                Send Us a Message
              </h3>

              <p className="text-secondary mb-4">
                Fill in the details below and we'll get back to you shortly.
              </p>

              <form>

                <div className="row g-3">

                  {/* Name */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Full Name
                    </label>

                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Enter your name"
                    />
                  </div>

                  {/* Email */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className="form-control p-3"
                      placeholder="Enter your email"
                    />
                  </div>

                  {/* Phone */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      className="form-control p-3"
                      placeholder="Enter phone number"
                    />
                  </div>

                  {/* Subject */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Subject
                    </label>

                    <select className="form-select p-3">
                      <option value="">Select Subject</option>
                      <option>Travel Inquiry</option>
                      <option>Booking Support</option>
                      <option>Payment Issue</option>
                      <option>Cancellation</option>
                      <option>Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Your Message
                    </label>

                    <textarea
                      className="form-control p-3"
                      rows="6"
                      placeholder="Write your message here..."
                    ></textarea>
                  </div>

                  {/* Submit */}
                  <div className="col-12">
                    <Link
                      to="/"
                      className="btn btn-primary btn-lg rounded-pill px-5 mt-2 fw-semibold"
                    >
                      Send Message
                      <i className="fa-solid fa-paper-plane ms-2"></i>
                    </Link>
                  </div>

                </div>

              </form>

            </div>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="text-center bg-light rounded-4 p-5 mt-5">

          <i className="fa-solid fa-plane-departure text-primary fs-1 mb-3"></i>

          <h3 className="fw-bold">
            Ready for Your Next Adventure?
          </h3>

          <p className="text-secondary mb-0">
            Let TravelGo help you turn your travel dreams into reality.
          </p>

        </div>

      </div>


    </>
  )
}

export default Contact
