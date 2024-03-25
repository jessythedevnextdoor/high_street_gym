import { db } from "../database.js";

export function newUserBooking(
  booking_user_id,
  booking_id,
  user_firstname,
  user_lastname,
  class_date,
  class_time,
  class_level,
  activity_name,
  activity_description,
  activity_duration,
  location_name,
) {
  return {
    booking_user_id,
    booking_id,
    user_firstname,
    user_lastname,
    class_date,
    class_time,
    class_level,
    activity_name,
    activity_description,
    activity_duration,
    location_name
  };
}

function newTrainerBooking(
  booking_id,
  booking_user_id,
  class_id,
  class_date,
  class_time,
  class_level,
  activity_name,
  activity_description,
  activity_duration,
  location_name,
  user_count
) {
  console.log("User count received:", user_count)
  return {
    booking_id,
    booking_user_id,
    class_id,
    class_date,
    class_time,
    class_level,
    activity_name,
    activity_description,
    activity_duration,
    location_name,
    user_count
  };
}

export async function getAllByUserID(booking_user_id) {
  const [allBookingResults] = await db.query(
    `SELECT
      b.booking_user_id,
      b.booking_id,
      u.user_firstname,
      u.user_lastname,
      c.class_date, 
      c.class_time,
      c.class_level,
      a.activity_name,
      a.activity_description,
      a.activity_duration,
      l.location_name
    FROM bookings b
    INNER JOIN classes c ON c.class_id = b.booking_class_id
    INNER JOIN activities a ON a.activity_id = c.class_activity_id
    INNER JOIN users u ON u.user_id = c.class_trainer_user_id
    INNER JOIN location l ON location_id = c.class_location_id
    WHERE b.booking_user_id = ? AND (c.class_date > CURRENT_DATE() OR (c.class_date = CURRENT_DATE() AND c.class_time > CURRENT_TIME()))
    ORDER BY class_date, class_time`,
    [booking_user_id]
  );

  return await allBookingResults.map((bookingResults) =>
    newUserBooking(
      bookingResults.booking_user_id,
      bookingResults.booking_id,
      bookingResults.user_firstname,
      bookingResults.user_lastname,
      bookingResults.class_date,
      bookingResults.class_time,
      bookingResults.class_level,
      bookingResults.activity_name,
      bookingResults.activity_description,
      bookingResults.activity_duration,
      bookingResults.location_name
    )
  );
}

export async function getAllByTrainerID(user_id) {
  const [allBookingResults] = await db.query(
    `SELECT
        bookings.*,
        classes.*,
        activities.activity_name,
        activities.activity_description,
        activities.activity_duration,
        location.location_name,
        users.*,
        (SELECT COUNT(*) FROM bookings WHERE bookings.booking_class_id = classes.class_id) AS user_count
    FROM 
      bookings
    JOIN 
      classes ON bookings.booking_class_id = classes.class_id
    JOIN 
      activities ON classes.class_activity_id = activities.activity_id
    JOIN 
      users ON bookings.booking_user_id = users.user_id
    JOIN 
      location ON classes.class_location_id = location.location_id
    WHERE 
      classes.class_trainer_user_id = ? AND (classes.class_date > CURRENT_DATE() OR (classes.class_date = CURRENT_DATE() AND classes.class_time > CURRENT_TIME()))
    ORDER BY 
      classes.class_date, classes.class_time;`,
    [user_id]
  );

  return await allBookingResults.map((bookingResults) =>
    newTrainerBooking(
        bookingResults.booking_id,
        bookingResults.booking_user_id,
        bookingResults.class_id,
        bookingResults.class_date,
        bookingResults.class_time,
        bookingResults.class_level,
        bookingResults.activity_name,
        bookingResults.activity_description,
        bookingResults.activity_duration,
        bookingResults.location_name,
        bookingResults.user_count
    )
  );
}

// const booking_user_id = 2;

// getAllByTrainerID(booking_user_id)
//   .then((result) => {
//     console.log("Bookings retrieved:", result);
//   })
//   .catch((error) => {
//     console.error("Failed to retrieve bookings:", error);
//   });
