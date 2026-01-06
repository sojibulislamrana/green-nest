import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-[#E7F4EC] flex flex-col items-center justify-center px-4 gap-4">
      {/* TOP SWITCH (outside card) */}
      <div className="flex gap-3 bg-white/60 backdrop-blur-sm border border-[#CDE7D7] rounded-full px-3 py-2 shadow-sm">
        <NavLink
          to="/auth/login"
          className={({ isActive }) =>
            `px-5 py-2 rounded-full text-sm font-medium transition ${
              isActive
                ? "bg-[#0E542C] text-white shadow"
                : "text-[#0E542C] hover:bg-white"
            }`
          }
        >
          Login
        </NavLink>
        <NavLink
          to="/auth/register"
          className={({ isActive }) =>
            `px-5 py-2 rounded-full text-sm font-medium transition ${
              isActive
                ? "bg-[#0E542C] text-white shadow"
                : "text-[#0E542C] hover:bg-white"
            }`
          }
        >
          Register
        </NavLink>
      </div>

      {/* MAIN CARD */}
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg border border-[#CDE7D7] overflow-hidden grid md:grid-cols-2">
        {/* LEFT: content + outlet */}
        <div className="p-6 md:p-8 flex flex-col gap-5">
          {/* brand */}
          <div>
            <h1 className="text-2xl font-bold text-[#0E542C]">Green Nest</h1>
            <p className="text-sm text-[#0E542C]/70 mt-1">
              Welcome back! Login or create a new account 🌿
            </p>
          </div>

          {/* here the page will be rendered */}
          <div className="mt-2">
            <Outlet />
          </div>

          <p className="text-[11px] text-[#0E542C]/50 mt-auto">
            By continuing, you agree to Green Nest’s terms & privacy.
          </p>
        </div>

        {/* RIGHT: illustration */}
        <div className="hidden md:flex bg-linear-to-b from-[#0E542C] to-[#147543] items-center justify-center p-6">
          <div className="text-center space-y-4 text-white">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 text-3xl">
              🌿
            </div>
            <h2 className="text-xl font-semibold">Grow with confidence</h2>
            <p className="text-sm text-white/80 max-w-xs mx-auto">
              Save your favourite plants, update your profile and chat with
              experts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
