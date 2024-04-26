import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendar, faUser, faListUl, faNewspaper, faFolder, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import { useAuthentication } from "../features/authentication";

export function FooterMenu() {
    const navigate = useNavigate()
const [user, login, logout] = useAuthentication()


if(!user) {
    return null  // Do not render FooterMenu if there is no user
}
    function onLogoutClick(e) {
        logout()
        navigate("/")
    }

    return <>
        <div className="btm-nav mt-auto">

  <Link to={"/"}>
  <FontAwesomeIcon icon={faCalendar} className="fa-xl" />
  <p>Timetable</p>
  </Link>

  <Link to={"/profile"}>
  <FontAwesomeIcon icon={faUser} className="fa-xl" />
  <p>Profile</p>
  </Link>

  {user && (user.user_role === 'manager' || user.user_role === 'trainer') ? (
        <Link to={"/trainer-bookings"}>
          <FontAwesomeIcon icon={faListUl} className="fa-xl" />
          <p>Bookings</p>
        </Link>
      ) : (
        <Link to={"/bookings"}>
          <FontAwesomeIcon icon={faListUl} className="fa-xl" />
          <p>Bookings</p>
        </Link>
      )}
    
  <Link to={"/blog"}>
  <FontAwesomeIcon icon={faNewspaper} className="fa-xl" />
  <p>Blog</p>
  </Link>

  {
  user && (user.user_role === "manager" || user.user_role === "trainer") && (
    <Link to={"/upload-xml"}>
      <FontAwesomeIcon icon={faFolder} className="fa-xl" />
      <p>Upload</p>
    </Link>
  )
}

  <a onClick={onLogoutClick}>
  <FontAwesomeIcon icon={faRightFromBracket} className="fa-xl" />
  <p>Logout</p>
  </a>
  
  </div>
    </>
}