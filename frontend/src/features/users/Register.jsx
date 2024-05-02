import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useState } from "react";
import { Footer } from "../../common/Footer.jsx";
import { Navbar } from "../../common/NavBar.jsx";
import * as Users from "../../api/users.js";
import { useNavigate } from "react-router-dom";
import { useAuthentication } from "../authentication.jsx";

export function Registration() {
  const navigate = useNavigate();
  const [user, login, logout] = useAuthentication();
  const [statusMessage, setStatusMessage] = useState("");

  // Validation schema setup with Yup for client-side form validation
  const validationSchema = Yup.object({
    user_firstname: Yup.string()
      .matches(/^[a-zA-Z-\s]{2,30}$/, "First name must be 2-30 characters long")
      .required("First name is required"),
    user_lastname: Yup.string()
      .matches(/^[a-zA-Z-\s]{2,30}$/, "Last name must be 2-30 characters long")
      .required("Last name is required"),
    user_phone: Yup.string()
      .matches(/^(\+614|04|614)\d{8}$/, "Phone number must be a valid Australian number")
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

  return (
    <>
      <Navbar />
      <main>
        <section>
          <h1 className="text-3xl text-center p-4">Register</h1>
          <article className="card w-80 sm:w-96 m-auto">
            {/* Formik component - manages form state and validation */}
            <Formik
              initialValues={{
                user_firstname: "",
                user_lastname: "",
                user_phone: "",
                user_email: "",
                user_address: "",
                user_password: ""
              }}
              validationSchema={validationSchema}
              onSubmit={(values, { setSubmitting }) => {
                setStatusMessage("Registering...");
                Users.registerUser(values)
                  .then(result => {
                    setStatusMessage(result.message);
                    login(values.user_email, values.user_password)
                      .then(() => {
                        navigate("/");
                      })
                      .catch(error => {
                        setStatusMessage("Login failed: " + error);
                        setSubmitting(false);
                      });
                  })
                  .catch(error => {
                    setStatusMessage("Registration failed: " + error);
                    setSubmitting(false);
                  });
              }}
            >
              {formik => (
                <Form className="flex flex-col items-center gap-2 card-body bg-success rounded-xl">
                  <h2 className="pb-0 pt-4 m-4 text-2xl text-slate-700 stat-value">Become a Member</h2>
                  <div className="w-full max-w-xs">
                    <label htmlFor="user_firstname" className="label-text text-xl text-slate-700 stat-value">First name</label>
                    <Field name="user_firstname" type="text" className="input input-bordered w-full max-w-xs"/>
                    <ErrorMessage name="user_firstname" component="div" className="label-text-alt text-base text-error" />
                  </div>

                  <div className="w-full max-w-xs">
                    <label htmlFor="user_lastname" className="label-text text-xl text-slate-700 stat-value">Last name</label>
                    <Field name="user_lastname" type="text" className="input input-bordered w-full max-w-xs"/>
                    <ErrorMessage name="user_lastname" component="div" className="label-text-alt text-base text-error" />
                  </div>

                  <div className="w-full max-w-xs">
                    <label htmlFor="user_phone" className="label-text text-xl text-slate-700 stat-value">Phone Number</label>
                    <Field name="user_phone" type="text" className="input input-bordered w-full max-w-xs"/>
                    <ErrorMessage name="user_phone" component="div" className="label-text-alt text-base text-error" />
                  </div>

                  <div className="w-full max-w-xs">
                    <label htmlFor="user_email" className="label-text text-xl text-slate-700 stat-value">Email Address</label>
                    <Field name="user_email" type="text" className="input input-bordered w-full max-w-xs"/>
                    <ErrorMessage name="user_email" component="div" className="label-text-alt text-base text-error" />
                  </div>

                  <div className="w-full max-w-xs">
                    <label htmlFor="user_address" className="label-text text-xl text-slate-700 stat-value">Home Address</label>
                    <Field name="user_address" type="text" className="input input-bordered w-full max-w-xs"/>
                    <ErrorMessage name="user_address" component="div" className="label-text-alt text-base text-error" />
                  </div>

                  <div className="w-full max-w-xs">
                    <label htmlFor="user_password" className="label-text text-xl text-slate-700 stat-value">Password</label>
                    <Field name="user_password" type="password" className="input input-bordered w-full max-w-xs"/>
                    <ErrorMessage name="user_password" component="div" className="label-text-alt text-base text-error" />
                  </div>

                  <div className="flex self-center">
                    <button type="submit" disabled={formik.isSubmitting} className="btn bg-slate-700 border-none rounded px-5 self-center w-30 m-2 hover-fade hover:fade text-white font-bold text-lg">Register</button>
                  </div>

                  {statusMessage && (
                    <div className="label">
                      <span className="label-text-alt p-2 m-2 text-error text-lg">{statusMessage}</span>
                    </div>
                  )}
                </Form>
              )}
            </Formik>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
