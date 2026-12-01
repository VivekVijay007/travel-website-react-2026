
import React, { useEffect, useState } from 'react';
import { getAllBookingsApi } from '../Service/apiService';
import jsPDF from 'jspdf';
import { deleteBookingApi } from '../Service/apiService';
import Swal from 'sweetalert2';

function BookingDeatails() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    // Get all bookings
    const fetchBookings = async () => {
        try {

            const response = await getAllBookingsApi();

            setBookings(response.data);

        } catch (error) {

            console.log("Error fetching bookings:", error);

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);
    // Download individual booking as PDF
    const downloadBooking = (item) => {

        const doc = new jsPDF();

        // Heading
        doc.setFontSize(22);
        doc.setTextColor(30, 100, 220);
        doc.text("TRAVEL BOOKING TICKET", 20, 20);

        doc.setFontSize(11);
        doc.setTextColor(100, 100, 100);
        doc.text("Your Travel Booking Confirmation", 20, 30);

        doc.line(20, 35, 190, 35);

        // Booking Information
        doc.setFontSize(15);
        doc.setTextColor(0, 0, 0);
        doc.text("Booking Information", 20, 47);

        doc.setFontSize(11);

        doc.text(`Booking ID: ${item.id}`, 20, 58);
        doc.text(`Destination: ${item.destination || ''}`, 20, 68);
        doc.text(`Customer Name: ${item.fullName || ''}`, 20, 78);
        doc.text(`Email: ${item.email || ''}`, 20, 88);
        doc.text(`Phone: ${item.phone || ''}`, 20, 98);

        // Travel Details
        doc.setFontSize(15);
        doc.text("Travel Details", 20, 115);

        doc.setFontSize(11);

        doc.text(`Departure Date: ${item.departureDate || ''}`, 20, 126);
        doc.text(`Return Date: ${item.returnDate || ''}`, 20, 136);
        doc.text(`Adults: ${item.adults}`, 20, 146);
        doc.text(`Kids: ${item.kids}`, 20, 156);
        doc.text(`Package: ${item.package || ''}`, 20, 166);

        // Payment Details
        doc.setFontSize(15);
        doc.text("Payment Details", 20, 183);

        doc.setFontSize(12);

        doc.text(
            `Total Amount: Rs. ${Number(item.totalPrice || 0).toLocaleString('en-IN')}`,
            20,
            195
        );

        doc.text(`Status: ${item.status || 'Confirmed'}`, 20, 205);

        // Footer
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);

        doc.text(
            "Thank you for booking with us. Have a wonderful journey!",
            20,
            225
        );

        // Download PDF
        doc.save(`Booking_${item.id}.pdf`);

    };

    const handleRemoveBooking = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to remove this booking?"
        );

        if (!confirmDelete) return;

        try {
            await deleteBookingApi(id);

            // Remove booking from UI
            setBookings((prevBookings) =>
                prevBookings.filter((item) => item.id !== id)
            );

            Swal.fire({
                title: "Deleted!",
                text: "Booking removed successfully!",
                icon: "success",
                confirmButtonText: "OK"
            });

        } catch (error) {
            console.error("Error removing booking:", error);
             
             Swal.fire({
                title: "Deleted!",
                text: "Failed to remove booking!",
                icon: "error",
                confirmButtonText: "OK"
            });
        }
    }; 
    return (
        <div className="container py-5 mt-5">

            {/* Heading */}
            <div className="text-center mb-5">

                <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3">
                    My Travel
                </span>

                <h1 className="display-5 fw-bold">
                    All <span className="text-primary">Bookings</span>
                </h1>

                <p className="text-secondary">
                    View all your confirmed travel bookings.
                </p>

            </div>

            {/* Loading */}
            {loading ? (

                <div className="text-center py-5">
                    <div className="spinner-border text-primary"></div>
                    <p className="text-secondary mt-3">
                        Loading bookings...
                    </p>
                </div>

            ) : bookings.length === 0 ? (

                <div className="text-center py-5">

                    <i className="bi bi-suitcase fs-1 text-secondary"></i>

                    <h4 className="fw-bold mt-3">
                        No Bookings Found
                    </h4>

                    <p className="text-secondary">
                        Your bookings will appear here.
                    </p>

                </div>

            ) : (

                <>

                    <h5 className="fw-bold mb-4">
                        Total Bookings: {bookings.length}
                    </h5>

                    <div className="row g-4">

                        {bookings.map((item) => (

                            <div className="col-lg-6" key={item.id}>

                                <div className="card border-0 shadow-sm rounded-4 h-100">

                                    <div className="card-body p-4">

                                        {/* Destination */}
                                        <div className="d-flex justify-content-between align-items-center mb-3">

                                            <h4 className="fw-bold mb-0">
                                                {item.destination}
                                            </h4>

                                            <span className="badge bg-success-subtle text-success rounded-pill">
                                                {item.status || "Confirmed"}
                                            </span>

                                        </div>

                                        <hr />

                                        {/* Customer */}
                                        <h6 className="fw-bold mb-3">
                                            Customer Information
                                        </h6>

                                        <p className="mb-2">
                                            <i className="bi bi-person text-primary me-2"></i>
                                            {item.fullName}
                                        </p>

                                        <p className="mb-2">
                                            <i className="bi bi-envelope text-primary me-2"></i>
                                            {item.email}
                                        </p>

                                        <p className="mb-3">
                                            <i className="bi bi-telephone text-primary me-2"></i>
                                            {item.phone}
                                        </p>

                                        <hr />

                                        {/* Travel Details */}
                                        <h6 className="fw-bold mb-3">
                                            Travel Details
                                        </h6>

                                        <div className="row g-3">

                                            <div className="col-6">
                                                <small className="text-secondary">
                                                    Departure
                                                </small>
                                                <h6 className="fw-semibold">
                                                    {item.departureDate}
                                                </h6>
                                            </div>

                                            <div className="col-6">
                                                <small className="text-secondary">
                                                    Return
                                                </small>
                                                <h6 className="fw-semibold">
                                                    {item.returnDate}
                                                </h6>
                                            </div>

                                            <div className="col-4">
                                                <small className="text-secondary">
                                                    Adults
                                                </small>
                                                <h6 className="fw-semibold">
                                                    {item.adults}
                                                </h6>
                                            </div>

                                            <div className="col-4">
                                                <small className="text-secondary">
                                                    Kids
                                                </small>
                                                <h6 className="fw-semibold">
                                                    {item.kids}
                                                </h6>
                                            </div>

                                            <div className="col-4">
                                                <small className="text-secondary">
                                                    Package
                                                </small>
                                                <h6 className="fw-semibold">
                                                    {item.package}
                                                </h6>
                                            </div>

                                        </div>

                                        <hr />

                                        {/* Price */}
                                        <div className="d-flex justify-content-between align-items-center">

                                            <h5 className="fw-bold mb-0">
                                                Total Amount
                                            </h5>

                                            <h4 className="text-primary fw-bold mb-0">
                                                ₹{Number(item.totalPrice).toLocaleString('en-IN')}
                                            </h4>

                                        </div>

                                        {/* Download Booking */}
                                        <div className="d-flex gap-2 mt-4">

                                            {/* Download Booking */}
                                            <button
                                                onClick={() => downloadBooking(item)}
                                                className="btn btn-primary rounded-pill flex-grow-1 fw-semibold"
                                            >
                                                <i className="bi bi-download me-2"></i>
                                                Download Booking
                                            </button>

                                            {/* Remove Booking */}
                                            <button
                                                onClick={() => handleRemoveBooking(item.id)}
                                                className="btn btn-outline-danger rounded-pill fw-semibold"
                                            >
                                                <i className="bi bi-trash me-2"></i>
                                                Remove
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </>

            )}

        </div>
    )
}

export default BookingDeatails
