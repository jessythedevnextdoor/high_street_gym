import { db} from "../database.js"

export function newClassActivity(
    class_id,
    class_location_id,
    class_trainer_user_id,
    class_date,
    class_time,
    class_level,
    activity_id,
    activity_name,
    activity_description,
    activity_duration,
) {
    return {
        class_id,
        class_location_id,
        class_trainer_user_id,
        class_date,
        class_time,
        class_level,
        activity_id,
        activity_name,
        activity_description,
        activity_duration,
    }
}

/**
 * Retrieves list of classes and activities from the database.
 * The database query selects activities linked to classes that occur between 
 * the startDate and endDate. The data is grouped by class date and activity ID * to avoid duplicates in the schedule presentation.
 * 
 * @param {string} startDate - The start date of the date range for querying class 
 * activities. Format: 'YYY-MM-DD'
 * @param {string} endDate - The end date of the date range for querying class 
 * activities. Format: 'YYY-MM-DD'
 * @returns {Promise<Array>} The promise return an array of class activity
 *  objects, structured as defined by the object constructor. If an error 
 *  occurs, the promise is rejected and handled using a catch block.
 */
export function getByDateRange(startDate, endDate) {
    return db.query(
        `
        SELECT
            MIN(classes.class_id) AS class_id,
            MIN(classes.class_location_id) AS class_location_id,
            MIN(classes.class_trainer_user_id) AS class_trainer_user_id,
            classes.class_date, 
            MIN(classes.class_time) AS class_time,
            MIN(classes.class_level) AS class_level,
            activities.activity_id,
            activity_name,
            activity_description,
            MIN(activity_duration) AS activity_duration
        FROM classes
        JOIN activities
        ON classes.class_activity_id = activities.activity_id
        WHERE classes.class_date BETWEEN ? AND ? AND (classes.class_date > CURRENT_DATE() OR (classes.class_date = CURRENT_DATE() AND classes.class_time > CURRENT_TIME()))
        GROUP BY classes.class_date, activities.activity_id
        ORDER BY class_date, class_time
        `,
        [startDate, endDate]
    ).then(([queryResult]) => {
        // convert each result into a model object
        return queryResult.map(
            result => newClassActivity(
                result.class_id,
                result.class_location_id,
                result.class_trainer_user_id,
                result.class_date,
                result.class_time,
                result.class_level,
                result.activity_id,
                result.activity_name,
                result.activity_description,
                result.activity_duration,
            )
        )
    }).catch( error => {
        return Promise.reject(new Error("Error getting results: " + error));
    })
}


// Test 
// getClassesAndActivitiesByLocationID(1).then(result => {
//     console.log('Test Passed: ', result);
// }).catch(error => {
//     console.error('Test Failed: ', error);
// });
