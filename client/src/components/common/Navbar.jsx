import { Link, matchPath, useLocation } from "react-router-dom";
import { BsChevronDown } from "react-icons/bs";
import logo from "../../assets/Logo/Logo-Full-Light.png";
import { NavbarLinks } from "../../data/navbar-links";
import { useSelector } from "react-redux";
import { AiOutlineShoppingCart } from "react-icons/ai";
import ProfileDropDown from "../core/Auth/ProfileDropDown";
import { useEffect, useState } from "react";
import { apiConnector } from "../../services/apiConnector";
import { categories } from "../../services/apis";

const Navbar = () => {
  const { token } = useSelector((state) => state.auth);
  const { user } = useSelector((state) => state.profile);
  const { totalItems } = useSelector((state) => state.cart);

  const location = useLocation();

  const [subLinks, setSubLinks] = useState([]);
  const fetchSubLinks = async () => {
    try {
      const result = await apiConnector("GET", categories.CATEGORIES_API);
      console.log("Printing sublinks result: ", subLinks);
      setSubLinks(result.data.data);
    } catch (error) {
      console.log("Cannot fetch the category list");
    }
  };

  useEffect(() => {
    fetchSubLinks();
  }, []);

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
                  <div className="group relative flex cursor-pointer items-center gap-1 text-richblack-25">
                    <p>{link.title}</p>
                    <BsChevronDown />
                    <div className="invisible absolute left-[50%] top-[50%] z-1000 flex w-50 translate-x-[-50%] translate-y-[3em] flex-col rounded-lg bg-richblack-5 p-4 text-richblack-900 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-[1.65em] group-hover:opacity-100 lg:w-75">
                      <div className="absolute left-[50%] top-0 -z-10 h-6 w-6 translate-x-[-50%] translate-y-[-40%] rotate-45 select-none rounded bg-richblack-5"></div>
                    </div>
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
          {user && user?.accountType != "Instructor" && (
            <Link to="/dashboard/cart" className="relative">
              <AiOutlineShoppingCart />
              {totalItems > 0 && <span>{totalItems}</span>}
            </Link>
          )}
          {token === null && (
            <Link to="/login">
              <button className="border border-richblack-700 bg-richblack-800 px-3 py-2 text-richblack-100 rounded-md">
                Log in
              </button>
            </Link>
          )}
          {token === null && (
            <Link to="/signup">
              <button className="border border-richblack-700 bg-richblack-800 px-3 py-2 text-richblack-100 rounded-md">
                Sign up
              </button>
            </Link>
          )}
          {token !== null && <ProfileDropDown />}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
