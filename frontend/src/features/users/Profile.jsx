import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FooterMenu } from "../../common/FooterMenu.jsx";
import { Navbar } from "../../common/NavBar";
import * as Users from "../../api/users.js";
import { useAuthentication } from "../authentication.jsx";
import Spinner from "../../common/Spinner.jsx";

export function Profile() {
  const [user] = useAuthentication();
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [initialValues, setInitialValues] = useState({
    user_firstname: "",
    user_lastname: "",
    user_phone: "",
    user_email: "",
    user_address: "",
    user_password: "",
  });

  // Validation schema setup with Yup for client-side form validation
  const validationSchema = Yup.object({
    user_firstname: Yup.string()
      .matches(/^[a-zA-Z-\s]{2,30}$/, "First name must be 2-30 characters long")
      .required("First name is required"),
    user_lastname: Yup.string()
      .matches(/^[a-zA-Z-\s]{2,30}$/, "Last name must be 2-30 characters long")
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
    .matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/, "Password must be 5 characters long and must include at least one uppercase letter, one lowercase letter, and one number")
      .required("Password is required"),
  });

  // Fetch user data when component mounts or user changes
  useEffect(() => {
    if (user?.user_id) {
      Users.getByID(user.user_id)
        .then((data) => {
          // Set initial form values after fetching user data
          setInitialValues({
            user_firstname: data.user_firstname || "",
            user_lastname: data.user_lastname || "",
            user_phone: data.user_phone || "",
            user_email: data.user_email || "",
            user_address: data.user_address || "",
            user_password: "",
          });
          setLoading(false);
        })
        .catch((error) => {
          setStatusMessage("Failed to load profile data: " + error.message);
          setLoading(false);
        });
    }
  }, [user?.user_id]);

  return (
    <>
      <Navbar />
      {loading ? (
        <Spinner />
      ) : (
        <main className="mb-20">
          <section>
            <h1 className="text-3xl text-center p-4">Profile</h1>
            <article className="card w-80 sm:w-96 m-auto">
              {/* Formik component to manage form state, validation, and submission */}
              <Formik
                initialValues={initialValues}
                enableReinitialize // Reinitialise new initial values
                validationSchema={validationSchema}
                onSubmit={(values, { setSubmitting }) => {
                  setStatusMessage("Updating profile...");
                  const updatedUserData = {
                    ...values,
                    user_id: user.user_id,
                    user_role: user.user_role, 
                    authentication_key: user.authentication_key,
                  };

                  Users.update(updatedUserData, user.authentication_key)
                    .then(() => {
                      setStatusMessage("Profile updated successfully.");
                      setSubmitting(false);
                    })
                    .catch((error) => {
                      setStatusMessage(
                        "Profile update failed: " + error.message
                      );
                      setSubmitting(false);
                    });
                }}>
                {(formik) => (
                  <Form className="flex flex-col items-center gap-2 card-body bg-success rounded-xl">
                    <h2 className="pb-0 pt-4 m-4 text-2xl text-slate-700">
                      Update Your Details
                    </h2>
                    <FieldGroup
                      label="First name"
                      name="user_firstname"
                      formik={formik}
                    />
                    <FieldGroup
                      label="Last name"
                      name="user_lastname"
                      formik={formik}
                    />
                    <FieldGroup
                      label="Phone Number"
                      name="user_phone"
                      formik={formik}
                    />
                    <FieldGroup
                      label="Email Address"
                      name="user_email"
                      formik={formik}
                    />
                    <FieldGroup
                      label="Home Address"
                      name="user_address"
                      formik={formik}
                    />
                    <FieldGroup
                      label="Password"
                      name="user_password"
                      type="password"
                      placeholder="Enter new password"
                      formik={formik}
                    />

                    <button
                      type="submit"
                      className="btn bg-slate-700 border-none rounded-md px-5 m-2 text-white font-bold text-lg">
                      Update Profile
                    </button>
                    {statusMessage && (
                      <div className="text-error">{statusMessage}</div>
                    )}
                  </Form>
                )}
              </Formik>
            </article>
          </section>
        </main>
      )}
      <FooterMenu />
    </>
  );
}

function FieldGroup({
  label,
  name,
  type = "text",
  placeholder = "Type here",
  formik,
}) {
  // Component to render each field with validation and error message
  return (
    <div className="w-full max-w-xs">
      <label htmlFor={name} className="label-text text-xl text-slate-700">
        {label}
      </label>
      <Field
        name={name}
        type={type}
        className="input input-bordered w-full max-w-xs"
        placeholder={placeholder}
      />
      <ErrorMessage name={name} component="div" className="text-red-500" />
    </div>
  );
}
