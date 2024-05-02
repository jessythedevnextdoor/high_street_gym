import { useEffect, useMemo, useState } from "react";
import * as Classes from "../../api/classes.js";
import { Navbar } from "../../common/NavBar.jsx";
import Spinner from "../../common/Spinner.jsx";
import { Footer } from "../../common/Footer.jsx";
import { FooterMenu } from "../../common/FooterMenu.jsx";
import { useNavigate } from "react-router-dom";
import { getFormattedDate } from "../../common/utilities.js";
import { useAuthentication } from "../authentication.jsx";

export default function HomePage() {
  const [user, login, logout] = useAuthentication();

  const navigate = useNavigate();

  const [statusMessage, setStatusMessage] = useState("");

  // Handle state where if card is clicked and user is not logged in, set status message.
  const [clickedCardId, setClickedCardId] = useState(null);

  const [groupedClasses, setGroupedClasses] = useState({});

  // State to keep track of the selected week index (0 for the current week)
  const [selectedWeekIndex, setSelectedWeekIndex] = useState(0);

  // useMemo hook is used here with an empty dependency array. This means the function inside useMemo will only run once when the component mounts.
  // The same value will be reused on every render unless the parent component renders
  // Array to hold this week and the next three weeks
  // Array.from is used to create an array with a length of four empty slots
  // The second argument to Array.from is a mapping function, which takes two parameters: '_' (used as a placeholder for the current element, which is undefined here) and 'i', which is the index of the current element.
  // The 'i' is the index of the index of the current element
  // The function calls getWeekStartDate for each index (o-3) and calculates the start date of the week for the current week (0) and for the next three weeks (1-3)
  const weeks = useMemo(() => {
    return Array.from({ length: 4 }, (_, i) => getWeekStartDate(i));
  }, []); // Empty dependency array means this only runs once when the component mounts

  // Calculate the start date for the week given its index relative to the current week
  function getWeekStartDate(weekIndex) {
    const today = new Date();
    const weekStartDate = new Date(today);
    weekStartDate.setDate(today.getDate() + 7 * weekIndex); // Move the start date forward by 7 days multiplied by the week index
    return weekStartDate;
  }
  // Fetch classes based on date range
  useEffect(() => {
    async function fetchClassSchedule() {
      try {
        const startDate = weeks[selectedWeekIndex];
        const endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + 6); // Adjust to end the week on Sunday
        const response = await Classes.getByDateRange(startDate, endDate);

        const classesByDay = response.groupedByDay;
        console.log("Classes by day:", classesByDay);

        const fetchedClasses = {};

        // Iterate over each day key in the classesByDay object
        Object.keys(classesByDay).forEach((day) => {
          // Create a new 'Set' to store unique activity names (already process)
          const uniqueActivities = new Set();
          // Filter out classes for the current day, include only those with unique activities
          const filteredClasses = classesByDay[day].filter((classObj) => {
            // Check if the activity name has already been encountered (exists in the set)
            if (!uniqueActivities.has(classObj.activity_name)) {
              // If new activity, add it to the set and keep class in the filtered list
              uniqueActivities.add(classObj.activity_name);
              return true;
            }
            // If activity already processed, don't include the class in filtered list
            return false;
          });

          // Map the filtered classes to format them with structured details for each class
          fetchedClasses[day] = filteredClasses.map((classObj) => ({
            ...classObj,

            activity: classObj.activity_name,
            description: classObj.activity_description,
            duration: classObj.activity_duration,
            location: classObj.location_name,
            trainer: `${classObj.trainer_firstname} ${classObj.trainer_lastname}`,
          }));
        });

        setGroupedClasses(fetchedClasses);
      } catch (error) {
        console.error("Error fetching classes: ", error);
        setStatusMessage(
          `Failed to fetch classes, please try again later. Error: ${error.message}`
        );
      }
    }

    fetchClassSchedule();
  }, [selectedWeekIndex, weeks]);

  const handleClassClick = (classObj, e) => {
    e.stopPropagation(); // Prevent unintentional triggers by stopping further events or "event bubbling" up the DOM tree.
    setClickedCardId(classObj.class_id);
    // if the user is logged in
    if (user) {
      
      const handleDateForAPI = (date) => {
        const localDate = new Date(date);
        localDate.setHours(localDate.getHours() + 10); // Adjust by adding 10 hours to UTC (Deafult SQL time) time to match AEST
        localDate.setMinutes(0);
        localDate.setSeconds(0);
        localDate.setMilliseconds(0);
        return localDate.toISOString(); // Convert to ISO string
      };
      // console.log("Activity ID being passed through parameters: ", classObj.activity_id);
      
      const adjustedDate = handleDateForAPI(classObj.class_date);
      // console.log("Adjusted date for API:", adjustedDate);

      navigate(`/booking/confirmation/${classObj.activity_id}`, {
        state: {
          class_date: adjustedDate, // Pass the adjusted date
        },
      });
    } else {
      e.preventDefault(); // Prevent default action if not logged in
      setStatusMessage("Please log in to book a class."); // Set a message prompting to log in
    }
  };

  return (
    <>
      <Navbar />
      <main className="mb-20">
        <section>
          <h1 className="text-center text-3xl p-4">Timetable</h1>

          {/* Choose current to next 4 weeks with 1st week starting from today */}
          <div className="flex flex-col justify-center items-center">
            <label
              htmlFor="weekSelection"
              className="form-control w-full max-w-xs">
             
                <span className="label label-text m-auto text-2xl text-slate-700 ">
                  Select Week
                </span>
                </label>

                <div className="dropdown dropdown-end">
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-circle btn-ghost btn-xs text-info">
                    <svg
                      tabIndex={0}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      className="w-4 h-4 stroke-current">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div
                    tabIndex={0}
                    className="card compact dropdown-content z-[1] shadow bg-base-100 rounded-box w-64">
                    <div tabIndex={0} className="card-body">
                      <p className="text-lg">
                        Choose from current to next 3 weeks with 1st week starting from today.
                      </p>
                    </div>
                  </div>
                </div>
             

              <select
                id="weekSelection"
                className="select select-bordered w-full max-w-xs text-xl m-2 focus:outline-slate-700"
                value={selectedWeekIndex}
                // Convert string value to number for indexing
                onChange={(e) => setSelectedWeekIndex(Number(e.target.value))}>
                {weeks.map((week, index) => (
                  <option
                    key={index}
                    value={index}
                    className="text-sm text-slate-700 bg-white">
                    {getFormattedDate(week)}
                  </option>
                ))}
              </select>
            
          </div>

          {/* Loading spinner when no data available */}
          {Object.keys(groupedClasses).length === 0 ? (
            <Spinner />
          ) : (
            Object.entries(groupedClasses).map(([day, classes]) => (
              <div key={day} className="mt-5">
                <div className="collapse bg-base-200">
                  <input type="checkbox" name="my-accordion-1" defaultChecked />
                  <div className="collapse-title p-1">
                    <h2 className="text-3xl font-bold text-center p-1 m-2">
                      {day} <span className="text-xl">&#x25BC; </span>
                    </h2>

                    {/* Display the day */}
                  </div>

                  <div className="collapse-content flex flex-col items-center space-y-4">
                    {classes.map((classObj) => (
                      <div
                        key={classObj.class_id}
                        className="card w-80 sm:w-96 m-auto p-1 bg-slate-700">
                        <div className="card-body p-1 h-full">
                          <h3 className="card-title text-2xl text-white p-1">
                            {classObj.activity}
                          </h3>

                          <div
                            onClick={(e) => handleClassClick(classObj, e)}
                            className="stats stats-vertical btn h-fit">
                            <div className="stat">
                              <div className="stat-title text-xl pb-1 text-center">
                                {classObj.duration} Minute Session
                              </div>

                              <div className="stat-title text-wrap text-xl text-slate-800">
                                {classObj.description}
                              </div>
                            </div>
                          </div>

                          {/* Display status message on card if no user*/}
                          {!user &&
                            clickedCardId === classObj.class_id &&
                            statusMessage && (
                              <div className="stat-title p-3 max-w-xs text-lg text-center text-error text-wrap m-auto status-message">
                                {statusMessage}
                              </div>
                            )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) }
        </section>
      </main>
      {user ? (
        <div className="mb-20 text-2xl text-center">
          End of Timetable for this week
        </div>
      ) : (
        <Footer />
      )}
      <FooterMenu />
    </>
  );
}
