import { FooterMenu } from "../../common/FooterMenu.jsx";
import { Navbar } from "../../common/NavBar.jsx";
import * as Blog from "../../api/blog.js";
import { useEffect, useState } from "react";
import * as Users from "../../api/users.js";
import { useAuthentication } from "../authentication.jsx";
import { formattedTime, getFormattedDate } from "../../common/utilities.js";
import * as Yup from 'yup';
import { Formik, Form, Field, ErrorMessage } from 'formik';

export function BlogPage() {
  const [user, login, logout] = useAuthentication();

  const [statusMessage, setStatusMessage] = useState("");

  const [blogPosts, setBlogPosts] = useState([]);

  async function fetchUserPosts() {
    try {
      const postsResponse = await Blog.getAll();
      const posts = postsResponse.posts;

      // console.log("Posts: ", posts)

      const userInfo = posts.map((post) => Users.getByID(post.post_user_id));
      const users = await Promise.all(userInfo);

      const postsWithUserInfo = posts.map((post, index) => ({
        ...post,
        userName: `${users[index].user_firstname} ${users[index].user_lastname}`,
        userRole: users[index].user_role,
        postTime: formattedTime(post.post_datetime),
        postDate: getFormattedDate(new Date(post.post_datetime)),
      }));

      setBlogPosts(postsWithUserInfo);
    } catch (error) {
      // console.log("Failed retrieving posts and user details: ", error)
      setStatusMessage("Failed to load posts");
    }
  }

  useEffect(() => {
    fetchUserPosts();
  }, []);



  const validationSchema = Yup.object({
    post_title: Yup.string()
      .required("Title is required")
      .min(5, "Title must be at least 5 characters long")
      .max(100, "Title cannot be more than 100 characters long"),
    post_content: Yup.string()
      .required("Content is required")
      .min(20, "Content must be at least 20 characters long")
      .max(2000, "Content cannot be more than 2000 characters long"),
  });

  function handleDeletePost(e, post_id) {
    e.preventDefault();

    Blog.deleteByID(post_id, user.authentication_key)
      .then((result) => {
        fetchUserPosts();
        setStatusMessage(result.message);
      })
      .catch((error) => {
        // console.log("Error deleting post: ", error)
        setStatusMessage(error.message);
      });
  }

  return (
    <>
      <Navbar />
      <article className="pb-20">
        <h1 className="text-3xl text-center m-5">Blog</h1>
        <section className="card card-body bg-slate-700 shadow-md text-primary-content w-80 sm:w-96 m-auto">
          <h2 className="text-2xl text-center font-bold text-white m-2">Create Post</h2>

          <Formik
            initialValues={{ post_title: '', post_content: '' }}
            validationSchema={validationSchema}
            onSubmit={(values, { setSubmitting, resetForm }) => {
              try {
                if (!user) {
                  // console.log("No user logged in.")
                  setStatusMessage("Please log in to create a post.");
                  setSubmitting(false)
                  return;
                }

                const postData = {
                  ...values,
                  post_user_id: user.user_id,
                };

                Blog.create(postData, user.authentication_key)
                  .then((result) => {
                    setStatusMessage(result.message);
                    resetForm()
                    fetchUserPosts();
                  })
                  .catch((error) => {
                    // console.log("Error adding post and fetching user posts", error)
                    setStatusMessage("Failed to add posts");
                  });
              } catch (error) {
                setSubmitting(false)
                setStatusMessage("Error to adding post to the feed: " + error);
              }

            }
            }
          >

            {({ isSubmitting, resetForm }) => (
              <Form
                className="flex flex-col items-center gap-2"
              >
                <label className="label form-control w-full max-w-xs flex items-start">
                  <span className="label-text text-lg font-bold text-white ">
                    Title
                  </span>
                </label>
                <Field
                  type="text"
                  name="post_title"
                  placeholder="What is your post about?"
                  className="input input-bordered w-full max-w-xs"
                  required
                />
                <ErrorMessage name="post_title" component="div" className="error-message text-error" />

                <label className="label form-control w-full max-w-xs flex items-start">
                  <span className="label-text text-lg font-bold text-white">
                    Content
                  </span>
                </label>
                <Field as="textarea" name="post_content"
                  className="textarea textarea-bordered text-base block  w-full max-w-xs"
                  placeholder="500 Characters Max"
                  required></Field>
                <ErrorMessage name="post_content" component="div" className="error-message text-error" />

                <div className="flex self-center">
                  <button
                    disabled={isSubmitting}
                    type="submit"
                    value="Post"
                    className="btn border-none rounded px-5 self-center w-30 m-2 hover-fade text-base bg-white text-slate-700 font-bold"
                  >Post</button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn border-none rounded px-5 self-center w-30 m-2 hover-fade text-base bg-error text-slate-700 font-bold">
                    Clear
                  </button>
                  
                </div>
                <label className="label">
                    <span className="label-text-alt text-lg text-white text-center">
                      {statusMessage}
                    </span>
                  </label>
              </Form>
            )}
          </Formik>

        </section>

        <section className="flex flex-col items-center gap-2 p-4">
          <h3 className="text-2xl text-center font-bold text-slate-700 m-2">Blog Feed</h3>
          {blogPosts.map((post) => (
            <div
              key={post.post_id}
              className="card w-80 sm:w-96 border-solid border-4 border-slate-700 text-primary-content m-2">
              <div className="card-body p-2">
                <div className="stat flex-col pb-0 justify-evenly border-solid">
                  <p className="stat-value text-lg">{post.userName}</p>
                  <p className="text-md font-bold text-slate-500 capitalize">
                    {post.userRole}
                  </p>
                </div>
                <article className="">
                  <h3 className="stat-value text-xl p-2 m-1 text-center">
                    {post.post_title}
                  </h3>
                  <p className="p-2 m-1 text-xl text-justify">
                    {post.post_content}
                  </p>
                  <div className="stat-title text-md text-slate-500 font-bold p-2 m-1">
                    Posted at {post.postTime} on <span>{post.postDate}</span>
                  </div>

                  {
                    (user && (user.user_role === "manager" || user.user_id === post.post_user_id)) && (
                      <button
                        type="button"
                        onClick={(e) => handleDeletePost(e, post.post_id)}
                        className="btn border-none rounded px-5 items-center w-30 m-2 hover-fade text-base bg-error text-slate-700 font-bold">
                        Delete
                      </button>
                    )
                  }
                </article>
              </div>
            </div>
          ))}
        </section>
      </article>
      <FooterMenu />
    </>
  );
}
