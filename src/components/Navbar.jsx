import {
  FaBars,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaSearch,
  FaMicrophone,
  FaTimes,
} from "react-icons/fa";

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import ThemeToggle from "../components/ThemeToggle";

function Navbar({ setOpen }) {
  const navigate = useNavigate();

  const [mobileSearch, setMobileSearch] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const dropdownRef = useRef();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  /* CLOSE PROFILE OUTSIDE CLICK */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav
        className="
          sticky top-0 z-[100]
          w-full h-[78px] sm:h-20

          bg-[#030712]/95
          backdrop-blur-3xl
          border-b border-white/10

          shadow-[0_10px_40px_rgba(0,0,0,0.65)]
        "
      >
        {/* BACKGROUND */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),transparent_35%),radial-gradient(circle_at_top_right,_rgba(6,182,212,0.15),transparent_35%),linear-gradient(to_right,_#03110f,_#07111d,_#111827)]" />

          <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:40px_40px]" />

          <div className="absolute -left-24 top-0 h-full w-72 bg-emerald-400/20 blur-[120px] animate-pulse" />

          <div
            className="absolute right-0 top-0 h-full w-80 bg-cyan-400/20 blur-[120px] animate-pulse"
            style={{ animationDuration: "5s" }}
          />

          <div className="absolute inset-y-0 left-[-30%] w-[40%] rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent blur-2xl animate-shine" />
        </div>

        {/* CONTENT */}
        <div className="relative z-10 h-full flex items-center justify-between px-3 sm:px-5 lg:px-8 gap-3">

          {/* LEFT */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setOpen((prev) => !prev)}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all duration-300"
            >
              <FaBars />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-[18px] bg-gradient-to-br from-emerald-300 via-emerald-500 to-cyan-500 flex items-center justify-center text-white font-black">
                I
              </div>

              <div className="hidden sm:block">
                <h1 className="text-lg md:text-2xl font-black tracking-[4px] text-white">
                  Inventory
                </h1>
                <p className="text-[10px] uppercase tracking-[5px] text-emerald-400">
                  System
                </p>
              </div>
            </div>
          </div>

          {/* SEARCH */}
          <div className="hidden lg:flex flex-1 justify-center px-6">
            <div className="w-full max-w-2xl">
              <div className="h-14 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 flex items-center gap-4 px-5">
                <FaSearch className="text-emerald-400" />

                <input
                  type="text"
                  placeholder="Search products, orders, users..."
                  className="flex-1 bg-transparent outline-none text-white"
                />

                <FaMicrophone className="text-gray-400" />
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* MOBILE SEARCH */}
            <button
              onClick={() => setMobileSearch(true)}
              className="lg:hidden w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300"
            >
              <FaSearch />
            </button>

            {/* THEME */}
            <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
              <ThemeToggle />
            </div>

            {/* NOTIFICATION */}
            <div className="relative z-[150]">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300"
              >
                <FaBell />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-14 z-[150] w-72 bg-[#0b1220] border border-white/10 rounded-2xl p-3">
                  <p className="text-sm text-white">🔔 No new notifications</p>
                </div>
              )}
            </div>

            {/* SETTINGS */}
            <button
              onClick={() => navigate("/settings")}
              className="hidden sm:flex w-11 h-11 rounded-2xl bg-white/5 border border-white/10 items-center justify-center text-gray-300 hover:bg-cyan-500 hover:text-white transition-all duration-500"
            >
              <FaCog />
            </button>

            {/* PROFILE */}
            <div className="relative z-[150]" ref={dropdownRef}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 pl-2 pr-3 py-2 rounded-full bg-white/5 border border-white/10"
              >
                <img
                  src={user?.profileImage || "https://i.pravatar.cc/100"}
                  className="w-10 h-10 rounded-full border-2 border-emerald-400"
                />

                <div className="hidden xl:block">
                  <h2 className="text-sm text-white">
                    {user?.name || "Admin"}
                  </h2>
                  <p className="text-xs text-emerald-400">
                    Super Admin
                  </p>
                </div>
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-16 z-[150] w-64 bg-[#0b1220] border border-white/10 rounded-3xl overflow-hidden">
                  <div className="p-5 border-b border-white/10">
                    <h2 className="text-white font-semibold">
                      {user?.name || "Admin"}
                    </h2>
                    <p className="text-sm text-emerald-400">
                      admin@gmail.com
                    </p>
                  </div>

                  <div className="p-2">
                    <button
                      onClick={() => {
                        navigate("/profile");
                        setProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-emerald-400"
                    >
                      <FaUser />
                      Profile
                    </button>

                    <button
                      onClick={() => navigate("/settings")}
                      className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-cyan-400"
                    >
                      <FaCog />
                      Settings
                    </button>

                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-red-400"
                    >
                      <FaSignOutAlt />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE SEARCH */}
      {mobileSearch && (
        <div className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-md lg:hidden">
          <div className="absolute top-5 left-1/2 -translate-x-1/2 w-[94%] max-w-md">
            <div className="h-14 flex items-center gap-3 px-4 rounded-3xl bg-[#0b1220] border border-white/10">
              <FaSearch className="text-emerald-400" />

              <input
                autoFocus
                className="flex-1 bg-transparent outline-none text-white"
                placeholder="Search here..."
              />

              <button
                onClick={() => setMobileSearch(false)}
                className="w-9 h-9 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center"
              >
                <FaTimes />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;