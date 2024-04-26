import { Link } from "react-router-dom";
import logo from '../assets/hsg-logo.png';
import { LoginModal } from "../features/users/LoginModal";
import { useAuthentication } from "../features/authentication";

export function Navbar() {
  const [user, login, logout, refresh] = useAuthentication()
  

    return (
      <header className="bg-white">
        <div className="navbar p-0">
          <div className="flex-1">
            <Link to={"/"} ><img src={logo} alt="" className="block w-24 p-0 m-0" /></Link>
          </div>
        {/* If user is logged in, show the login button text as the user's first name, otherwise, show 'Login' */}
          { user && user.user_id ? (<label className="btn px-5 rounded border-none bg-slate-700 text-base font-bold text-white mr-4">
           Hello {user.user_firstname}
          </label>) : <LoginModal />}
        </div>
      </header>
    );
  }

  