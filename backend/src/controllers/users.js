import * as Users from "../models/users.js";
import { Router } from "express";
import bcrypt from "bcryptjs";
import { v4 as uuid4 } from "uuid";
import xml2js from "xml2js";
import auth from "../middleware/auth.js";
import * as Yup from "yup";

// create router to connect to controllers
const userController = Router();

userController.post("/login", (req, res) => {
  // Get login data from the request body
  let loginData = req.body;

  // todo: request validation

  Users.getByEmail(loginData.email)
    .then((user) => {
      if (bcrypt.compareSync(loginData.password, user.user_password)) {
        user.authentication_key = uuid4().toString();

        Users.updateLogin(user).then((result) => {
          // console.log("Login result: ", result)
          res.status(200).json({
            status: 200,
            message: "user logged in",
            authentication_key: user.authentication_key,
          });
        });
      } else {
        res.status(400).json({
          status: 400,
          message: "Invalid credentials",
        });
      }
    })
    .catch((error) => {
      // console.log(error)
      res.status(500).json({
        status: 500,
        message: "Login failed",
      });
    });
});

userController.get("/authentication/:authentication_key", (req, res) => {
  const authentication_key = req.params.authentication_key;

  Users.getByAuthenticationKey(authentication_key)
    .then((user) => {
      res.status(200).json({
        status: 200,
        message: "Get user by authentication key",
        user: user,
      });
    })
    .catch((error) => {
      // console.log("Auth: ", error)
      res.status(500).json({
        status: 500,
        message: "Failed to get user by authentication key",
      });
    });
});

// LOGOUT POST
// Get by authentication key
userController.post(
  "/logout",
  auth(["manager", "trainer", "member"]),
  (req, res) => {
    const authentication_key = req.get("X-AUTH-KEY");
    Users.getByAuthenticationKey(authentication_key)
      .then((user) => {
        user.authentication_key = null;
        Users.update(user).then((user) => {
          res.status(200).json({
            status: 200,
            message: "User logged out",
          });
        });
      })
      .catch((error) =>
        res.status(500).json({
          status: 500,
          message: "Failed to logout user",
        })
      );
  }
);

// Post create/register user - hard code as member (public, no authorisation/authentication required)
userController.post("/register", async (req, res) => {
  const userData = req.body;

  try {
    // request validation here:
    // Check if the email already exist, if so give an error
    const userAlreadyExists = await Users.getByEmail(userData.user_email);
    if (userAlreadyExists) {
      return res.status(409).json({
        status: 409,
        message: "The provided email address is already in use",
      });
    }

    // Validation schema setup with Yup for server-side insertion validation
    const userSchema = Yup.object({
      user_firstname: Yup.string()
        .matches(
          /^[a-zA-Z-\s]{2,30}$/,
          "First name must be 2-30 characters long"
        )
        .required("First name is required"),
      user_lastname: Yup.string()
        .matches(
          /^[a-zA-Z-\s]{2,30}$/,
          "Last name must be 2-30 characters long"
        )
        .required("Last name is required"),
      user_phone: Yup.string()
        .matches(
          /^(\+614|04|614)\d{8}$/,
          "Phone number must be a valid Australian number"
        )
        .required("Phone number is required"),
      user_email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      user_address: Yup.string()
        .min(10, "Address must be at least 10 characters long")
        .max(100, "Address can be no longer than 100 characters")
        .required("Address is required"),
      user_password: Yup.string()
        .matches(
          /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/,
          "Password must be 5 characters long and must include at least one uppercase letter, one lowercase letter, and one number"
        )
        .required("Password is required"),
    });

    const validUserData = await userSchema.validate(userData);
    // hash the password
    validUserData.user_password = bcrypt.hashSync(validUserData.user_password);

    // convert the user data into a User model Object
    const user = Users.newUser(
      null,
      validUserData.user_email,
      validUserData.user_password,
      "member",
      validUserData.user_phone,
      validUserData.user_firstname,
      validUserData.user_lastname,
      validUserData.user_address,
      null
    );

    const createdUser = await Users.create(user);
    res.status(200).json({
      status: 200,
      message: "User created successfully",
      createdUser,
    });
  } catch (error) {
    // console.log("error registering user:", error)
    res.status(500).json({
      status: 500,
      message: "Failed to create user",
    });
  }
});

userController.patch(
  "/update",
  auth(["manager", "trainer", "member"]),
  async (req, res) => {
    const userData = req.body;

    try {
      // Validation schema setup with Yup for server-side insertion validation
      const userSchema = Yup.object({
        user_firstname: Yup.string().matches(
          /^[a-zA-Z-\s]{2,30}$/,
          "First name must be 2-30 characters long"
        ),
        user_lastname: Yup.string().matches(
          /^[a-zA-Z-\s]{2,30}$/,
          "Last name must be 2-30 characters long"
        ),
        user_phone: Yup.string().matches(
          /^(\+614|04|614)\d{8}$/,
          "Phone number must be a valid Australian number"
        ),
        user_email: Yup.string().email("Invalid email address"),
        user_address: Yup.string()
          .min(10, "Address must be at least 10 characters long")
          .max(100, "Address can be no longer than 100 characters"),
        user_password: Yup.string()
          .matches(
            /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/,
            "Password must be 5 characters long and must include at least one uppercase letter, one lowercase letter, and one number"
          )
          .notRequired(),
      });

      // Fetch current user data to retrieve the password in the req.body, if any
      let currentUser = await Users.getByID(userData.user_id);
      if (!currentUser) {
        return res.status(404).json({ status: 404, message: "User not found" });
      }

      //   if (userData.user_password && userData.user_password.trim()) {
      //     // console.log("Password before hashing: ", userData.user_password); // Temporary log for debugging
      // }

      const validUserData = await userSchema.validate(userData, {
        abortEarly: false, // Provide all errors at once
        context: { requirePassword: false }, // Password is not required unless changing it
      });

      // Prepare user data for update
      const user = {
        user_id: userData.user_id,
        user_email: validUserData.user_email,
        user_role: userData.user_role,
        user_phone: validUserData.user_phone,
        user_firstname: validUserData.user_firstname,
        user_lastname: validUserData.user_lastname,
        user_address: validUserData.user_address,
        // Check if the provided password is different from the stored password
        // Hash new password
        // Keep the old password if unchanged
        // Retain old password if not provided
        user_password:
          userData.user_password && userData.user_password.trim()
            ? bcrypt.hashSync(userData.user_password)
            : currentUser.user_password, 
        authentication_key: userData.authentication_key,
      };

      // Update user in the database
      Users.update(user);
      res.status(200).json({
        status: 200,
        message: "User updated successfully",
        userData: {
          ...validUserData,
          user_password: undefined, // Don't return the password, even hashed
          authentication_key: user.authentication_key,
        },
      });
    } catch (error) {
      // console.log("error updating user:", error)
      res.status(500).json({
        status: 500,
        message: "Failed to updated user",
      });
    }
  }
);

userController.post(
  "/upload-xml/",
  auth(["manager", "trainer"]),
  (req, res) => {
    if (req.files && req.files["xml-file"]) {
      const XMLFile = req.files["xml-file"];
      const file_text = XMLFile.data;

      const parser = new xml2js.Parser();
      parser
        .parseStringPromise(file_text)
        .then((data) => {
          const memberUpload = data["users"];
          const membersData = memberUpload["user"];
          const saltRounds = 10;
          Promise.all(
            membersData.map((memberData) => {
              // Access the first element of each array - This is to access the plain password to hash
              const plainPassword = memberData.user_password[0].toString();
              const userEmail = memberData.user_email[0].toString();
              const userRole = memberData.user_role[0].toString();
              const userPhone = memberData.user_phone[0].toString();
              const userFirstName = memberData.user_firstname[0].toString();
              const userLastName = memberData.user_lastname[0].toString();
              const userAddress = memberData.user_address[0].toString();

              return bcrypt
                .hash(plainPassword, saltRounds)
                .then((hashedPassword) => {
                  const memberModel = Users.newUser(
                    null,
                    userEmail,
                    hashedPassword, // Use the hashed password
                    userRole,
                    userPhone,
                    userFirstName,
                    userLastName,
                    userAddress
                  );
                  return Users.create(memberModel);
                });
            })
          )
            .then((results) => {
              res.status(200).json({
                status: 200,
                message: "XML Upload insert successful",
                results,
              });
            })
            .catch((error) => {
              // console.error('Processing error:', error);
              res.status(500).json({
                status: 500,
                message: "XML Upload failed: " + error,
              });
            });
        })
        .catch((error) => {
          // console.error('Parsing error:', error);
          res.status(500).json({
            status: 500,
            message: "Error parsing XML: " + error,
          });
        });
    } else {
      res.status(400).json({
        status: 400,
        message: "No file selected",
      });
    }
  }
);

// Get by ID
userController.get("/:id", (req, res) => {
  const user_id = req.params.id;
  // console.log("Requested user ID: ", user_id)
  Users.getByID(user_id)
    .then((user) => {
      res.status(200).json({
        status: 200,
        message: "Get user by ID",
        user,
      });
    })
    .catch((error) => {
      // console.log(error)
      res.status(500).json({
        status: 500,
        message: "Failed to get user by ID",
      });
    });
});

// update user by ID - trainer/manager can update any, member can update self
// Patch update user
// get id of user being updated from the parameter
// get user data from the request body
// Use ID passed in the URL - as the resource identifier (RESTful practice)
// validation
// user can only view their own information - code needs tro be implemented

// Delete user by ID - manager only to delete any. member can delete self.

// TEST HASHED PASSWORD GENERATOR
// const hashedPassword = bcrypt.hashSync("abc123");
// console.log(hashedPassword);

export default userController;
