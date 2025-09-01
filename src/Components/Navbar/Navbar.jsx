import React, { useContext, useEffect } from "react";
import "./Navbar.css";
import { Link, NavLink, useNavigate } from "react-router";
import { UserContext } from "../../Context/UserContext";
import { initFlowbite } from "flowbite";
export default function Navbar() {
  let { user, setUser } = useContext(UserContext);
  let navig = useNavigate();
  useEffect(() => {
    initFlowbite();
  }, []);
  function logOut() {
    localStorage.removeItem("token");
    setUser(null);
    navig("/login");
  }
  return (
    <>
      <div className="dark">
        <nav className="bg-white border-gray-200 dark:bg-gray-800 shadow-lg">
          <div className="max-w-screen-2xl flex flex-wrap items-center content-center justify-between mx-auto p-4">
            <Link
              to="/"
              className="flex items-center space-x-3 rtl:space-x-reverse ms-20"
            >
              <img
                src="https://flowbite.com/docs/images/logo.svg"
                className="h-8"
                alt="Flowbite Logo"
              />
              <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white uppercase">
                Social App
              </span>
            </Link>
            <button
              data-collapse-toggle="navbar-default"
              type="button"
              className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
              aria-controls="navbar-default"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 17 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 1h15M1 7h15M1 13h15"
                />
              </svg>
            </button>
            <div
              className="hidden w-full md:block md:w-auto me-5"
              id="navbar-default"
            >
              <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-800 dark:border-gray-700">
                {user ? (
                  <>
                    <li className="pt-2">
                      <NavLink
                        to="profile"
                        className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-500 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                      >
                        Profile
                      </NavLink>
                    </li>
                    <li className="pt-2">
                      <NavLink
                        to="editprofile"
                        className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-500 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                      >
                        Edit Profile
                      </NavLink>
                    </li>
                    <li>
                      <div className="flex items-center gap-4">
                        <img
                          className="w-10 h-10 rounded-full"
                          src={user.photo}
                          alt=""
                        />
                        <div className="font-medium dark:text-white">
                          <div className="inline me-7">Hello {user.name}</div>
                          <i
                            onClick={logOut}
                            className="fa-solid fa-arrow-right-from-bracket cursor-pointer hover:text-blue-500"
                          ></i>
                        </div>
                      </div>
                    </li>

                    {/* <button
                      id="dropdownAvatarNameButton"
                      data-dropdown-toggle="dropdownAvatarName"
                      className="flex items-center text-sm pe-1 font-medium text-gray-900 rounded-full hover:text-blue-600 dark:hover:text-blue-500 md:me-0 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:text-white"
                      type="button"
                    >
                      <span className="sr-only">Open user menu</span>
                      <img
                        className="w-8 h-8 me-2 rounded-full"
                        src={user.photo}
                        alt="user photo"
                      />
                      <div className="inline me-7">Hello {user.name}</div>
                      <svg
                        className="w-2.5 h-2.5 ms-3"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 10 6"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="m1 1 4 4 4-4"
                        />
                      </svg>
                    </button> */}
                    {/* <!-- Dropdown menu --> */}
                    {/* <div
                      id="dropdownAvatarName"
                      className="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700 dark:divide-gray-600"
                    >
                      <div className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                        <div className="font-medium ">Pro User</div>
                        <div className="truncate">name@flowbite.com</div>
                      </div>
                      <ul
                        className="py-2 text-sm text-gray-700 dark:text-gray-200"
                        aria-labelledby="dropdownInformdropdownAvatarNameButtonationButton"
                      >
                        <li>
                          <Link
                            to="profile"
                            className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                          >
                            Profile
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="editprofile"
                            className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                          >
                            Edit Profile
                          </Link>
                        </li>
                      </ul>
                      <div
                        onClick={logOut}
                        className="py-2 flex justify-between"
                      >
                        <Link
                          to="#"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
                        >
                          Sign out
                        </Link>
                        <i className="fa-solid fa-arrow-right-from-bracket cursor-pointer hover:text-blue-500"></i>
                      </div>
                    </div> */}
                  </>
                ) : (
                  <>
                    <li>
                      <NavLink
                        to="login"
                        className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-500 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                      >
                        Login
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="register"
                        className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-500 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                      >
                        Register
                      </NavLink>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}

// {/* <button id="dropdownAvatarNameButton" data-dropdown-toggle="dropdownAvatarName" className="flex items-center text-sm pe-1 font-medium text-gray-900 rounded-full hover:text-blue-600 dark:hover:text-blue-500 md:me-0 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:text-white" type="button">
// <span className="sr-only">Open user menu</span>
// <img className="w-8 h-8 me-2 rounded-full" src={user.photo} alt="user photo"/>
// <div className="inline me-7">Hello {user.name}</div>
// <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
// <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4"/>
// </svg>
// </button>

// {/* <!-- Dropdown menu --> */}
// <div id="dropdownAvatarName" className="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700 dark:divide-gray-600">
//     <div className="px-4 py-3 text-sm text-gray-900 dark:text-white">
//       <div className="font-medium ">Pro User</div>
//       <div className="truncate">name@flowbite.com</div>
//     </div>
//     <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownInformdropdownAvatarNameButtonationButton">
//       <li>
//         <Link to="profile" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Profile</Link>
//       </li>
//       <li>
//         <Link to="editprofile" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Edit Profile</Link>
//       </li>
//     </ul>
//     <div onClick={logOut} className="py-2 flex justify-between">
//       <Link to="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">Sign out</Link>
//       <i className="fa-solid fa-arrow-right-from-bracket cursor-pointer hover:text-blue-500"></i>
//     </div>
// </div> */}
