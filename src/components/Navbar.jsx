import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Leaf } from "lucide-react";

function Navbar() {
  const { user, loading, logout } = useAuth();

  const navLinkClass = ({ isActive }) =>
    isActive ? "text-[#0E542C] font-semibold underline" : "";

  return (
    <div className="bg-base-200 shadow-sm">
      <div className="navbar max-w-7xl mx-auto px-4">
        {/* LEFT */}
        <div className="navbar-start">
          {/* mobile dropdown */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-100 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to="/" className={navLinkClass}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/plants" className={navLinkClass}>
                  Plants
                </NavLink>
              </li>
              <li>
                <NavLink to="/profile" className={navLinkClass}>
                  My Profile
                </NavLink>
              </li>
            </ul>
          </div>
          <NavLink
            to="/"
            className="btn btn-ghost text-2xl text-[#0E542C] gap-2"
          >
            <Leaf size={22} /> Green Nest
          </NavLink>
        </div>

        {/* CENTER (desktop) */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-1">
            <li>
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/plants" className={navLinkClass}>
                Plants
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile" className={navLinkClass}>
                My Profile
              </NavLink>
            </li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="navbar-end gap-2">
          {loading ? (
            <span className="loading loading-spinner loading-sm text-primary" />
          ) : user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full">
                  <img
                    alt={user.displayName || user.email || "User"}
                    src={user.photoURL || "/avatar.png"}
                  />
                </div>
              </div>
              <ul
                tabIndex={-1}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-100 mt-3 w-52 p-2 shadow"
              >
                <li className="pointer-events-none">
                  <span className="font-semibold">
                    {user.displayName || "Green Nest user"}
                  </span>
                  <span className="text-xs text-base-content/50">
                    {user.email}
                  </span>
                </li>
                <li>
                  <NavLink to="/profile">My Profile</NavLink>
                </li>
                <li>
                  <button onClick={logout}>Logout</button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="flex gap-2">
              <NavLink
                to="/auth/login"
                className="btn btn-sm border-[#0E542C] text-[#0E542C] hover:bg-[#0E542C] hover:text-white"
              >
                Login
              </NavLink>
              <NavLink
                to="/auth/register"
                className="btn btn-sm bg-[#0E542C] text-white border-none"
              >
                Register
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
