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

export function BookingsPage() {
  const [user, login, logout] = useAuthentication();
  const [userBookings, setUserBookings] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");

  
    async function fetchUserBookings() {
      if (user?.user_id) {
        try {
          // Fetch bookings from the API
          const response = await Bookings.getUserBookingsByUserID(user.user_id, user.authentication_key);

          // Extract the data from the response here
          if (response && response.booking) {
            setUserBookings(response.booking); // Assuming response.booking is the array you need
          } else {    
            setStatusMessage("No Bookings found")
          }
        } catch (error) {
          console.error("Failed to fetch bookings:", error);
          setUserBookings([]); // Handle error state as needed
        }
      }
    }

    useEffect(() => {
    fetchUserBookings();
  }, [user]);

  function handleDeleteBooking(e, booking_id) {
    e.preventDefault();
    Bookings.deleteByID(booking_id, user.authentication_key)
      .then((result) => {
        fetchUserBookings();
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
      <section className="justify-centre m-auto pb-20">
        <h1 className="text-3xl text-center p-4">Bookings</h1>
        {statusMessage && (
          <div className="stat-title p-3 max-w-xs text-lg text-center text-error m-auto status-message">
            {statusMessage}
          </div>
        )}
        {userBookings.length > 0 ? (
          userBookings.map((booking) => (
            <div key={booking.booking_id} className="m-2 card-wrapper">
              <div className="card m-auto w-80 sm:w-96 bg-slate-700 text-primary-content">
                <div className="card-body p-2">
                  <h2 className="card-title p-2 text-3xl text-white font-bold">{booking.activity_name}</h2>
                  <div className="stats stats-vertical shadow">
                    <div className="stat flex flex-col justify-around">
                    <div className="stat-desc text-lg font-bold ">
                        {booking.activity_duration} minutes
                      </div>
                      <div className="stat-value text-lg font-bold">
                        With {booking.user_firstname} {booking.user_lastname}
                      </div>
                      <div className="stat-value">
                        {getDayOfWeek(new Date(booking.class_date))}
                      </div>
                      <div className="stat-value">
                       At  {formattedTime(booking.class_time)}
                      </div>
                      <div className="stat-desc text-lg font-bold">
                        {getFormattedDate(new Date(booking.class_date))}
                      </div>
                    </div>
                             
                  </div>

                  <div className="card-actions justify-end p-1">
                    <button
                      type="button"
                      onClick={(e) => handleDeleteBooking(e, booking.booking_id)}
                      className="btn text-base btn-error">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="stat-title text-lg font-bold text-center text-wrap">No bookings found. <br></br> Go to the Timetable to make a booking.</div>
        )}
      </section>
      <FooterMenu />
    </>
  );
}
