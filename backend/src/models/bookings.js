import { db } from "../database.js";

export function newBooking(
  booking_id,
  booking_created_time,
  booking_user_id,
  booking_class_id
) {
  return {
    booking_id,
    booking_created_time,
    booking_user_id,
    booking_class_id,
  };
}

export async function create(booking) {
  return db
    .query(
      `
        INSERT INTO bookings (
            booking_id,
            booking_created_time,
            booking_user_id,
            booking_class_id
        ) 
        VALUES (?, ?, ?, ?)
    `,
      [
        booking.booking_id,
        booking.booking_created_time,
        booking.booking_user_id,
        booking.booking_class_id,
      ]
    )
    .then(([result]) => {
      return { ...booking, id: result.insertId };
    });
}

export async function update(booking) {
  return db.query(
    `
        UPDATE bookings
        SET 
        booking_created_time = ?,
        booking_user_id = ?,
        booking_class_id = ?
        WHERE booking_id = ?
        `,
    [
      booking.booking_id,
      booking.booking_created_time,
      booking.booking_user_id,
      booking.booking_class_id,
    ]
  );
}

export async function getAll() {
  // Execute a SQL query to select all bookings from the 'bookings' table
  // Use destructuring to extract the first element (results array) from the array returned by db.query
  const [allBookingResults] = await db.query("SELECT * FROM bookings");
  console.log(allBookingResults);
  return allBookingResults.map((bookingResult) =>
    newBooking(
      bookingResult.booking_id,
      bookingResult.booking_created_time,
      bookingResult.booking_user_id,
      bookingResult.booking_class_id
    )
  );
}

// getAll()
//     .then(bookings => console.log("Bookings retrieved:", bookings))
//     .catch(error => console.log("Error:", error));

// export async function getTop(amount) {
//   const [allBookingResults] = await db.query(
//     "SELECT * FROM bookings ORDER BY booking_created_time DESC LIMIT ?",
//     [amount]
//   );
//   return await allBookingResults.map((bookingResult) =>
//     newBooking(
//       bookingResult.booking_id,
//       bookingResult.booking_created_time,
//       bookingResult.booking_user_id,
//       bookingResult.booking_class_id
//     )
//   );
// }

export async function getByID(booking_id) {
  const [allBookingResults] = await db.query(
    `SELECT * from bookings WHERE booking_id = ?`,
    booking_id
  );

  if (allBookingResults.length > 0) {
    const bookingResult = allBookingResults[0];

    return Promise.resolve(
      newBooking(
        bookingResult.booking_id,
        bookingResult.booking_created_time,
        bookingResult.booking_user_id,
        bookingResult.booking_class_id
      )
    );
  } else {
    return Promise.reject("No results found");
  }
}

export async function deleteByID(booking_id) {
  return db.query("DELETE FROM bookings WHERE booking_id = ?", booking_id);
}
