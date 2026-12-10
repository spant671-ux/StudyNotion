import { Link, matchPath, useLocation } from "react-router-dom";
import { BsChevronDown } from "react-icons/bs";
import logo from "../../assets/Logo/Logo-Full-Light.png";
import { NavbarLinks } from "../../data/navbar-links";

const Navbar = () => {
  const location = useLocation();

  // Check if the current URL matches a nav link's route
  const matchRoute = (route) => {
    return matchPath({ path: route }, location.pathname);
  };

  return (
    /* Top Navbar Wrapper */
    <div className="flex h-14 items-center justify-center border-b border-b-richblack-700">
      {/* Centered Navbar Container */}
      <div className="flex w-11/12 max-w-maxContent items-center justify-between">
        {/* Brand Logo */}
        <Link to="/">
          <img
            src={logo}
            alt="StudyNotion"
            width={160}
            height={42}
            loading="lazy"
          />
        </Link>

        {/* Center Navigation Links */}
        <nav>
          <ul className="flex gap-x-6 text-richblack-25">
            {NavbarLinks.map((link, index) => (
              <li key={index}>
                {link.title === "Catalog" ? (
                  /* Catalog Dropdown Trigger */
                  <div className="flex cursor-pointer items-center gap-1 text-richblack-25">
                    <p>{link.title}</p>
                    <BsChevronDown />
                  </div>
                ) : (
                  /* Standard Route Link */
                  <Link to={link?.path}>
                    <p
                      className={`${
                        matchRoute(link?.path)
                          ? "text-yellow-25"
                          : "text-richblack-25"
                      }`}
                    >
                      {link.title}
                    </p>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Auth Buttons (Log in & Sign up) */}
        <div className="flex items-center gap-x-4">
          {/* Log in Button */}
          <Link to="/login">
            <button className="cursor-pointer rounded-md border border-richblack-700 bg-richblack-800 px-3 py-2 text-richblack-100 transition-colors duration-200 hover:bg-richblack-700">
              Log in
            </button>
          </Link>

          {/* Sign up Button */}
          <Link to="/signup">
            <button className="cursor-pointer rounded-md border border-richblack-700 bg-richblack-800 px-3 py-2 text-richblack-100 transition-colors duration-200 hover:bg-richblack-700">
              Sign up
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
