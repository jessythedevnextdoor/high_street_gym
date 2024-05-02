import { Link, useNavigate } from "react-router-dom";
import { useAuthentication } from "../authentication";
import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export function LoginModal() {
  const navigate = useNavigate();

  // Any component that is a descendant of the authentication provider can have access to [user, login, logout, refresh]
  const [user, login, logout, refresh] = useAuthentication();

  const [statusMessage, setStatusMessage] = useState("");
  const [formData, setFormData] = useState({
    user_email: "",
    user_password: "",
  });

  const validationSchema = Yup.object({
    user_email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    user_password: Yup.string()
      .matches(
        /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/,
        "Password must be 5 characters long and must include at least one uppercase letter, one lowercase letter, and one number"
      )
      .required("Password is required"),
  });

  return (
    <>
      {/* The button to open modal */}
      <label
        htmlFor="my_modal_7"
        className="btn px-5 rounded border-none bg-slate-700 text-base font-bold text-white m-2">
        Login
      </label>

      <Formik
        initialValues={{
          user_email: "",
          user_password: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { setSubmitting }) => {
          setStatusMessage("Logging in...");
          login(values.user_email, values.user_password)
            .then((result) => {
              setStatusMessage(result);
              navigate("/");
            })
            .catch((error) => {
              setStatusMessage("Login failed: " + error);
              setSubmitting(false);
            });
        }}>
        {(formik) => (
          <>
            {/* Put this part before </body> tag */}
            <input type="checkbox" id="my_modal_7" className="modal-toggle" />
            <div className="modal" role="dialog">
              <div className="modal-box shadow-2xl">
                <Form className="p-1 bg-none">
                  <h3 className="text-lg font-bold text-center">
                    Welcome back!
                  </h3>
                  <div className="form-control">
                    <label
                      htmlFor="user_email"
                      className="label-text text-xl text-slate-700 ">
                      Email Address
                    </label>
                    <Field
                      name="user_email"
                      type="text"
                      placeholder="email@example.com"
                      className="input input-bordered"
                    />
                    <ErrorMessage
                      name="user_email"
                      component="div"
                      className="label-text-alt text-base text-error"
                    />
                  </div>
                  <div className="form-control">
                    <label
                      htmlFor="user_password"
                      className="label-text text-xl text-slate-700">
                      Password
                    </label>
                    <Field
                      name="user_password"
                      type="password"
                      placeholder="Abcde123"
                      className="input input-bordered"
                    />
                    <ErrorMessage
                      name="user_password"
                      component="div"
                      className="label-text-alt text-base text-error"
                    />
                  </div>

                  <label className="label">
                    <span className="label-text-alt text-lg text-error text-center">
                      {statusMessage}
                    </span>
                  </label>
                  <div className="flex justify-center items-center p-2">
                    <button
                      type="submit"
                      disabled={formik.isSubmitting}
                      className="btn border-none rounded px-5 self-center w-30 m-2 hover-fade text-base text-white bg-slate-700 font-bold">
                      Login
                    </button>
                    <Link
                      to={"/register"}
                      className="btn border-none rounded px-5 self-center w-30 m-2 hover-fade text-base btn-success">
                      Register
                    </Link>
                  </div>
                </Form>
              </div>
              <label className="modal-backdrop" htmlFor="my_modal_7">
                Close
              </label>
            </div>
          </>
        )}
      </Formik>
    </>
  );
}
