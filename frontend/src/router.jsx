import { createBrowserRouter } from "react-router-dom";
import { Registration } from "./features/users/Register.jsx";
import { BookingConfirmation } from "./features/bookings/BookingConfirmation.jsx";
import { Profile } from "./features/users/Profile.jsx";
import Upload from "./features/xml/UploadXML.jsx";
import HomePage from "./features/users/HomePage.jsx";
import { BlogPage } from "./features/blog/BlogPage.jsx";
import { BookingsPage } from "./features/bookings/BookingsPage.jsx";
import { TrainerBookingsPage } from "./features/bookings/TrainerBookingsPage.jsx";



//define new router
const router = createBrowserRouter([
    //TODO: Add routes to pages
    {
        path: "/",
        element: <HomePage />
    },    
    {
        path: "/register",
        element: <Registration />
    },
    {
        path: "/blog",
        element: <BlogPage />
    },
    {
        path: "/booking/confirmation/:activity_id",
        element: <BookingConfirmation />
    },
    {
        path: "/profile",
        element: <Profile />
    },
    {
        path: "/bookings",
        element: <BookingsPage />
    },
    {   
        path: "/trainer-bookings",
        element: <TrainerBookingsPage />
    },
    {
        path: "/upload-xml",
        element: <Upload />
    }
    
])

export default router