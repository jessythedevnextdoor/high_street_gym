import { db } from "../database.js";

export function newXMLClassList(
  user_id,
  user_role,
  user_firstname,
  user_lastname,
  activity_id,
  activity_name,
  location_id,
  location_name,
) {
  return {
    user_id,
    user_role,
    user_firstname,
    user_lastname,
    activity_id,
    activity_name,
    location_id,
    location_name,

  };
}

export async function getReferenceData() {
  try {
   const [referenceListResults] = await db.query(`
       SELECT DISTINCT
           a.activity_id,
           a.activity_name,
           l.location_id,
           l.location_name,
           u.user_id AS trainer_user_id,
           u.user_firstname AS trainer_firstname,
           u.user_lastname AS trainer_lastname
       FROM 
           classes c
       JOIN 
           activities a ON c.class_activity_id = a.activity_id
       JOIN 
           location l ON c.class_location_id = l.location_id
       JOIN 
           users u ON c.class_trainer_user_id = u.user_id
       WHERE 
           u.user_role = 'trainer'
   `);

   return referenceListResults.map((reference) => newXMLClassList(
       reference.trainer_user_id,
       'trainer', 
       reference.trainer_firstname,
       reference.trainer_lastname,
       reference.activity_id,
       reference.activity_name,
       reference.location_id,
       reference.location_name,
   ));
  } catch (error) {
   console.error("Error getting results:", error);
   return Promise.reject(error);
 }
}
      

// getReferenceData().then(results => console.log("results retrieved:", results))
//     .catch(error => console.log("Error:", error));