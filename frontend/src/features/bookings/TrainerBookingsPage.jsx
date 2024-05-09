import { useState, useEffect } from "react";
import { FooterMenu } from "../../common/FooterMenu.jsx";
import { Navbar } from "../../common/NavBar.jsx";
import * as Bookings from "../../api/bookings.js";
import { useAuthentication } from "../authentication.jsx";
import {
  formattedTime,
  getDayOfWeek,
  getFormattedDate,
} from "../../common/utilities.js";

// Filter out duplicate bookings based on class_id's
function getBookingsByOneClass(bookings) {
  // Initialise array to store non-duplicate bookings
  const uniqueClasses = [];
  // Use 'Set' collection to store class_id's that have been processed befroe
  const classIDs = new Set();
  // Loop through each booking (array of objects)
  bookings.forEach((booking) => {
    // Check if the class_id is already in the set; if not, process further
    if (!classIDs.has(booking.class_id)) {
      // Add the class_id to the set to track it as processed
      classIDs.add(booking.class_id);
      // Add the booking to the array of unique classes
      uniqueClasses.push(booking);
    }
  });

  return uniqueClasses;
}

export function TrainerBookingsPage() {
  const [user, login, logout] = useAuthentication();
  const [trainerBookings, setTrainerBookings] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");

  async function fetchTrainerBookings() {
    if (user?.user_id) {
      try {
        const bookings = await Bookings.getTrainerBookingsByUserID(
          user.user_id,
          user.authentication_key
        );

        const uniqueBookings = getBookingsByOneClass(bookings.booking);
        setTrainerBookings(uniqueBookings);
      } catch (error) {
        console.error("Failed to fetch bookings:", error);
        setStatusMessage("Failed to fetch bookings");
        setTrainerBookings([]);
      }
    }
  }
  useEffect(() => {
    fetchTrainerBookings();
  }, [user]);

  function handleDeleteBooking(e, booking_id) {
    e.preventDefault();

    Bookings.deleteByID(booking_id, user.authentication_key)
      .then((result) => {
        fetchTrainerBookings();
        setStatusMessage(result.message);
      })
      .catch((error) => {
        console.log("Error deleting booking: ", error);
        setStatusMessage(error.message);
      });
  }

  return (
    <>
      <Navbar />
      <main className="mb-20">
        <section className="justify-centre m-auto pb-20">
          <h1 className="text-3xl text-center p-4">Trainer Bookings</h1>
          {statusMessage && (
            <div className="stat-title p-3 max-w-xs text-lg text-center text-error m-auto status-message">
              {statusMessage}
            </div>
          )}
          {trainerBookings.map((booking) => (
            <div key={booking.booking_id} className="m-2 card-wrapper">
              <div className="card m-auto w-80 sm:w-96 bg-slate-700 text-primary-content">
                <div className="card-body p-2">
                  <h2 className="card-title p-2 text-3xl font-bold text-white">
                    {booking.activity_name}
                  </h2>
                  <div className="stats stats-vertical shadow">
                  <div className="stat">
                      <div className="stat-desc text-lg font-bold">
                        {getFormattedDate(new Date(booking.class_date))}
                      </div>
                      <div className="stat-value">
                        {getDayOfWeek(new Date(booking.class_date))}
                      </div>
                      </div>
                      <div className="stat">
                      <div className="stat-desc text-lg font-bold">
                        {booking.activity_duration} minutes
                      </div>
                      <div className="stat-value">
                        {formattedTime(booking.class_time)}
                      </div>
                    </div>

                    <div className="stat">
                      <div className="stat-title text-lg font-bold">
                        Booked Members
                      </div>
                      <div className="stat-value">{booking.user_count}</div>
                    </div>
                  </div>
                  <div className="card-actions justify-end p-1">
                    <button
                      type="button"
                      onClick={(e) =>
                        handleDeleteBooking(e, booking.booking_id)
                      }
                      className="btn text-base btn-error">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {trainerBookings.length === 0 && (
            <div className="stat-title text-lg font-bold text-center text-wrap">
              No bookings found.
            </div>
          )}
        </section>
      </main>
      <FooterMenu />
    </>
  );
}
