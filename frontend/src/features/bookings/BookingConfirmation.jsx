import { FooterMenu } from "../../common/FooterMenu.jsx";
import { Navbar } from "../../common/NavBar.jsx";
import * as Trainers from "../../api/users.js";
import * as Activities from "../../api/activities.js";
import * as Locations from "../../api/locations.js";
import * as Classes from "../../api/classes.js";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { formattedTime, getFormattedDate } from "../../common/utilities.js";
import * as Bookings from "../../api/bookings.js";
import { useAuthentication } from "../authentication.jsx";

export function BookingConfirmation() {
  const [user, login, logout] = useAuthentication();

  const navigate = useNavigate();

  const location = useLocation();

  const { activity_id } = useParams();

  const { class_date } = location.state; // Accessing passed state

  console.log("Query parameter: ", class_date);

  const [classDetails, setClassDetails] = useState([]);

  const [selectedClass, setSelectedClass] = useState({});

  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    async function fetchClassDetails() {
      try {
        const classes = await Classes.getByActivityAndDate(
          activity_id,
          class_date,
          user.authentication_key
        );

        if (classes) {
          const detailedClasses = await Promise.all(
            classes.classesByActivityID.map(async (classObj) => {
              const [trainer, location, activity] = await Promise.all([
                Trainers.getByID(classObj.class_trainer_user_id),
                Locations.getByID(classObj.class_location_id),
                Activities.getByID(classObj.class_activity_id),
              ]);

              return {
                ...classObj,
                trainer: `${trainer.user_firstname} ${trainer.user_lastname}`,
                location: location.location_name,
                activity: activity.activity_name,
                level: classObj.class_level,
                time: formattedTime(classObj.class_time),
                date: getFormattedDate(new Date(classObj.class_date)),
              };
            })
          );

          setClassDetails(detailedClasses); // Set an array of detailed class objects
          setSelectedClass(detailedClasses[0]); // Set the first class
        } else {
          throw new Error("No class details found or bad response");
        }
      } catch (error) {
        console.error("Error fetching class details:", error);
        setStatusMessage("Failed to fetch class details.");
      }
    }

    if (activity_id && class_date) {
      fetchClassDetails();
    }
  }, [activity_id, class_date]);

  const handleSelectChange = (newClassId) => {
    const selected = classDetails.find(
      (classObj) => classObj.class_id === parseInt(newClassId)
    );

    setSelectedClass(selected || {});
  };

  async function handleBooking(e) {
    e.preventDefault();

    // console.log("User logged in? ", user)
    if (!user) {
      // console.log("No user logged in.")

      setStatusMessage("Please log in to book a class.");
      return;
    }

    if (!selectedClass || !selectedClass.class_id) {
      console.log("Invalid class selection.");
      setStatusMessage("Please select from options before booking.");
      return;
    }

    setStatusMessage("Creating your booking...");

    const bookingData = {
      booking_user_id: user.user_id,
      booking_class_id: selectedClass.class_id,
    };
    // console.log("Booking Data being sent: ", bookingData);

    Bookings.create(bookingData, user.authentication_key).then((result) => {
      setStatusMessage(result.message);
    });
  }

  return (
    <>
      <Navbar />
      <main className="">
        <section>
          <article>
            <h1 className="text-3xl text-center p-4">Confirm Class Booking</h1>
            {statusMessage && (
              <div className="stat-title p-3 max-w-xs text-lg text-center text-error text-wrap m-auto status-message">
                {statusMessage}
              </div>
            )}
            <form className="justify-center mt-5" onSubmit={handleBooking}>
              <div className="m-2 card-wrapper">
                <div className="card w-80 sm:w-96 m-auto p-3 bg-slate-700 shadow-md text-primary-content">
                  {selectedClass && selectedClass.activity && (
                    <>
                      <h2 className="text-center p-2 text-3xl text-white font-bold">
                        {selectedClass.activity}
                      </h2>
                      <p className="text-center text-2xl text-white ">
                        {selectedClass.date}
                      </p>
                    </>
                  )}
                  <div className="card-body p-2">
                    <div className="flex flex-col justify-center items-center my-2">
                      <label
                        htmlFor="classTimeLocationSelect"
                        className="flex-col items-start label form-control w-full max-w-xs">
                        <span className="label-text text-2xl text-white ">
                          Time and Location
                        </span>
                      </label>
                      <select
                        id="classTimeLocationSelect"
                        className="select select-bordered w-full max-w-xs text-xl m-2 focus:outline-sol focus:outline-slate-100"
                        value={selectedClass.class_id || ""}
                        onChange={(e) => handleSelectChange(e.target.value)}
                        required>
                        <option className="text-md " value="true" disabled>
                          Select Time & Location
                        </option>
                        {classDetails.map((item) => (
                          <option
                            className="text-md"
                            key={item.class_id}
                            value={item.class_id}>
                            {item.time} at {item.location}
                          </option>
                        ))}
                      </select>

                      <label
                        htmlFor="classTrainerLevelSelect"
                        className="flex-col items-start label form-control w-full max-w-xs">
                        <span className="label-text text-2xl text-white">
                          Trainer and Level
                        </span>
                      </label>
                      <select
                        id="classTrainerLevelSelect"
                        className="select select-bordered w-full max-w-xs text-xl m-2 "
                        value={selectedClass.class_id || ""}
                        onChange={(e) => handleSelectChange(e.target.value)}
                        required>
                        <option className="text-md " disabled value="true">
                          Select Trainer & Level
                        </option>
                        {classDetails.map((item) => (
                          <option
                            className="text-md"
                            key={item.class_id}
                            value={item.class_id}>
                            {item.trainer} - {item.level}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center justify-center">
                      <input
                        type="submit"
                        value="Book"
                        className="btn border-none rounded px-5 w-30 m-2 hover-fade bg-white text-slate-700 text-lg font-bold"
                      />
                      <input
                        type="reset"
                        value="Back"
                        className="btn rounded px-5 border-none w-30 m-2 hover-fade text-lg bg-error"
                        onClick={() => navigate("/")}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </article>
        </section>
      </main>
      <FooterMenu />
    </>
  );
}
