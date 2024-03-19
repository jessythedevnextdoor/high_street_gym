import * as Classes from "../models/classes.js"
import * as ClassActivities from "../models/class-activities.js"
import * as XMLList from "../models/xml-reference.js"
import { Router } from "express"
import xml2js from "xml2js"
import auth from "../middleware/auth.js"

const classController = Router()

classController.get("/xml", auth(['manager', 'trainer']), (req, res) => {
    XMLList.getReferenceData().then(XMLList => {
        res.status(200).json({
            status: 200,
            message: "XML list",
            XMLList
            
        })
    }).catch(error => {
        console.log(error)
        res.status(500).json({
            status: 500,
            message: "Failed to get XML List",
        })
    }) 
})

classController.get("/schedule", async (req, res) => {
    try {
        const { startDate } = req.query;
        const parsedStartDate = new Date(startDate);
        
        const endDate = new Date(parsedStartDate);
        endDate.setDate(parsedStartDate.getDate() + 7); // Set endDate to 7 days later
        parsedStartDate.setHours(0,  0, 0, 0)
  
        const scheduledClasses = await ClassActivities.getByDateRange(parsedStartDate, endDate, );
  
      // Group classes by the day of the week
      const groupedByDay = groupBy(scheduledClasses, ({ class_date }) => {
        const date = new Date(class_date);
        if (isNaN(date)) {
          console.error('Invalid date found:', class_date);
          return 'Invalid Date';
        }
        return date.toLocaleDateString('en-au', { weekday: 'long' }, - 10);
      });
  
      // Respond with the grouped classes
      res.status(200).json({
        status: 200,
        message: "Classes retrieved for this week",
        groupedByDay
      });
    } catch (error) {
    //   console.log("Failed to retrieve class schedule", error);
      res.status(500).json({
        status: 500,
        message: "Failed to retrieve scheduled classes: " + error.message,
      });
    }
  });

  function groupBy(array, keyFn) {
    const result = {};
    array.forEach(item => {
        const key = keyFn(item);
        if (!result[key]) {
            result[key] = [];
        }
        result[key].push(item);
    });
    return result;
}



classController.get("/booking/:id", auth(['manager', 'trainer', 'member']), (req, res) => {
    const activity_id = req.params.id;
    const class_date = req.query.date; 

    // console.log(`Fetching classes for Activity ID: ${activity_id} on Date: ${class_date}`);


    // console.log(`Fetching classes for Activity ID: ${activity_id} on Date: ${class_date}`);

    if (!class_date) {
        console.error("Missing date query parameter");
        return res.status(400).json({
            status: 400,
            message: "Missing required query parameter: date"
        });
    }


    Classes.getByActivityAndDate(activity_id, class_date)
        .then(classesByActivityID => {
            if (classesByActivityID.length === 0) {
                // console.log("No classes found");
                return res.status(404).json({
                    status: 404,
                    message: "No classes found for the specified activity ID and date"
                });
            }
            // console.log("Classes retrieved successfully");
            res.json({
                status: 200,
                message: "Successfully retrieved classes by activity ID and date",
                classesByActivityID
            });
        })
        .catch(error => {
            // console.error("Error fetching classes:", error);
            res.status(500).json({
                status: 500,
                message: "Failed to get classes by activity ID and date",
                error: error.message
            });
        });
});



classController.post("/upload-xml/", auth(['manager', 'trainer']), (req, res) => {
    //  Check to see if any files ("files" = XML file middleware) are submitted with this post anf check if the name matches "xml-file"
    if(req.files && req.files["xml-file"]) {
        // Access the XML files as a string
        const XMLFile = req.files["xml-file"]
        if (!XMLFile.data) {
            return res.status(400).json({
                status: 400,
                message: "Invalid XML file format"
            });
        }
        // Tell JS to interpret the file from bytes to text
        const file_text = XMLFile.data.toString()
        // console.log(file_text)
        // Set up XML parser
        // create a new parser object
        const parser = new xml2js.Parser()
        // use parser then attach method to parse the string and get a promise from the results, give it the file contents (the string) 
        parser.parseStringPromise(file_text)
        // then turn it into an object
        .then(data => {
            const classActivityUpload = data["classes"]

            const classesData = classActivityUpload["class"]
                // console.log("classActivityUpload: ", classActivityUpload)
           
                Promise.all(classesData.map((classData) => {
                    // Convert the XML object into a model object
                    const classModel = Classes.newClass(
                        null,
                        classData.class_date.toString(),
                        classData.class_time.toString(),
                        classData.class_location_id.toString(),
                        classData.class_activity_id.toString(),
                        classData.class_trainer_user_id.toString(),
                        classData.class_level.toString()                        
                    )

                    return Classes.create(classModel)
                   
                })).then(results => {
                    res.status(200).json({
                        status: 200,
                        message: "XML Upload insert successful",
                        results
                    })
                }).catch(error => {
                    res.status(500).json({
                        status: 500,
                        message: "XML Upload failed: " + error
                    })
                })
        }).catch(error => {
            res.status(500).json({
                status: 500,
                message: "Error parsing XML: " + error
            })
        })
    } else {
        res.status(400).json({
            status: 400,
            message: "No file selected"
        })
    }
})



export default classController