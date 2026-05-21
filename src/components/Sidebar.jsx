import { Link, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBox,
  FaList,
  FaShoppingCart,
  FaTruck,
  FaUsers,
  FaUser,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";

function Sidebar({ open, setOpen }) {
  const location = useLocation();

  const menus = [
    {
      name: "Dashboard",
      icon: <FaTachometerAlt />,
      path: "/dashboard",
    },
    {
      name: "Products",
      icon: <FaBox />,
      path: "/products",
    },
    {
      name: "Inventory",
      icon: <FaBox />,
      path: "/inventory",
    },
    {
      name: "Categories",
      icon: <FaList />,
      path: "/categories",
    },
    {
      name: "sales",
      icon: <FaShoppingCart />,
      path: "/sales",
    },
    {
      name: "Orders",
      icon: <FaShoppingCart />,
      path: "/orders",
    },
    {
      name: "Suppliers",
      icon: <FaTruck />,
      path: "/suppliers",
    },
    {
      name: "Users",
      icon: <FaUsers />,
      path: "/users",
    },
    {
      name: "Profile",
      icon: <FaUser />,
      path: "/profile",
    },
  ];
  const navigate = useNavigate();

  /* MOBILE CLOSE */
  const handleClose = () => {
    if (window.innerWidth < 1024) {
      setOpen(false);
    }
  };
 const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  setOpen(false);

  navigate("/login");
};

  return (
    <>
      {/* MOBILE OVERLAY */}
      <div
        onClick={handleClose}
        className={`
          fixed inset-0 z-40

          bg-black/70
          backdrop-blur-md

          transition-all duration-300

          lg:hidden

          ${
            open
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      ></div>

      {/* SIDEBAR */}
     <aside
  className={`
    fixed top-0 left-0 z-50

    h-screen

    overflow-y-auto
    overflow-x-hidden

    bg-[#030712]/95
    backdrop-blur-3xl

    border-r border-white/10

    shadow-[10px_0_50px_rgba(0,0,0,0.65)]

    transition-all duration-500

    w-[290px]

    ${open ? "translate-x-0" : "-translate-x-full"}

    lg:translate-x-0

    ${open ? "lg:w-72" : "lg:w-24"}
  `}
>
        {/* BACKGROUND */}
        <div className="absolute inset-0 overflow-hidden">
          {/* MAIN BG */}
          <div
            className="
              absolute inset-0

              bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(6,182,212,0.15),transparent_35%),linear-gradient(to_bottom,_#020617,_#07111d,_#111827)]
            "
          ></div>

          {/* GRID */}
          <div
            className="
              absolute inset-0
              opacity-[0.06]

              bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)]

              bg-[size:35px_35px]
            "
          ></div>

          {/* GLOW */}
          <div
            className="
              absolute -top-20 -left-20

              w-72 h-72

              rounded-full

              bg-emerald-500/20

              blur-[120px]

              animate-pulse
            "
          ></div>

          <div
            className="
              absolute bottom-0 right-0

              w-72 h-72

              rounded-full

              bg-cyan-500/20

              blur-[120px]

              animate-pulse
            "
            style={{
              animationDuration: "5s",
            }}
          ></div>

          {/* SHINE */}
          <div
            className="
              absolute inset-y-0 left-[-40%]

              w-[50%]

              rotate-12

              bg-gradient-to-r
              from-transparent
              via-white/10
              to-transparent

              blur-3xl

              animate-shine
            "
          ></div>

          {/* CURVE LINES */}
          <div className="absolute right-0 top-0 opacity-20">
            <svg
              width="320"
              height="180"
              viewBox="0 0 320 180"
              fill="none"
            >
              <path
                d="M0 180C80 40 240 40 320 180"
                stroke="url(#line1)"
                strokeWidth="1.2"
              />

              <path
                d="M30 180C110 60 220 60 290 180"
                stroke="url(#line2)"
                strokeWidth="1"
              />

              <defs>
                <linearGradient
                  id="line1"
                  x1="0"
                  y1="0"
                  x2="320"
                  y2="0"
                >
                  <stop stopColor="#10B981" />

                  <stop
                    offset="1"
                    stopColor="#ffffff"
                    stopOpacity="0"
                  />
                </linearGradient>

                <linearGradient
                  id="line2"
                  x1="0"
                  y1="0"
                  x2="320"
                  y2="0"
                >
                  <stop stopColor="#06B6D4" />

                  <stop
                    offset="1"
                    stopColor="#ffffff"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* CONTENT */}
        <div className="relative z-10 h-full flex flex-col">
          {/* HEADER */}
          <div
            className="
              h-20

              flex items-center justify-between

              px-4 sm:px-6

              border-b border-white/10
              mt-4
            "
          >
            {/* LOGO */}
            <div
              className="
                flex items-center gap-3
                min-w-0
              "
            >
              {/* ICON */}
              <div className="relative flex-shrink-0">
                <div
                  className="
                    absolute inset-0

                    rounded-[18px]

                    bg-emerald-500

                    blur-2xl opacity-50
                  "
                ></div>

                <div
                  className="
                    relative

                    w-11 h-11 sm:w-12 sm:h-12

                    rounded-[18px]

                    bg-gradient-to-br
                    from-emerald-300
                    via-emerald-500
                    to-cyan-500

                    flex items-center justify-center

                    text-white
                    text-lg sm:text-xl
                    font-black

                    shadow-[0_0_30px_rgba(16,185,129,0.45)]

                    hover:rotate-[8deg]
                    hover:scale-110

                    transition-all duration-500
                  "
                >
                  I
                </div>
              </div>

              {/* TEXT */}
              <div
                className={`
                  whitespace-nowrap

                  transition-all duration-500

                  ${
                    open
                      ? "opacity-100"
                      : "lg:opacity-0 lg:w-0 overflow-hidden"
                  }
                `}
              >
                <h1
                  className="
                    text-xl sm:text-2xl

                    font-black

                    tracking-[3px]

                    text-white
                  "
                >
                  Inventory
                </h1>

                <p
                  className="
                    text-[10px]

                    uppercase

                    tracking-[5px]

                    text-emerald-400

                    mt-1
                  "
                >
                  System
                </p>
              </div>
            </div>

            {/* MOBILE CLOSE */}
            <button
              onClick={handleClose}
              className="
                lg:hidden

                w-10 h-10

                rounded-2xl

                bg-white/5
                border border-white/10

                flex items-center justify-center

                text-gray-300

                hover:bg-red-500
                hover:text-white

                transition-all duration-300
              "
            >
              <FaTimes />
            </button>
          </div>

          {/* MENUS */}
          <div
            className="
              flex-1

              flex flex-col justify-between

              px-3 py-5
            "
          >
            {/* TOP MENU */}
            <ul className="space-y-2">
              {menus.map((menu, index) => {
                const active =
                  location.pathname === menu.path;

                return (
                  <li key={index}>
                    <Link
                      to={menu.path}
                      onClick={handleClose}
                      className={`
                        relative group

                        flex items-center gap-4

                        px-4 py-3.5

                        rounded-2xl

                        overflow-hidden

                        transition-all duration-300

                        ${
                          active
                            ? `
                              bg-gradient-to-r
                              from-emerald-500
                              via-green-500
                              to-cyan-500

                              text-white

                              shadow-[0_0_30px_rgba(16,185,129,0.45)]

                              scale-[1.02]
                            `
                            : `
                              text-gray-300

                              hover:bg-white/5
                              hover:text-emerald-400

                              hover:translate-x-1
                            `
                        }
                      `}
                    >
                      {/* ACTIVE GLOW */}
                      {active && (
                        <>
                          <div
                            className="
                              absolute inset-0

                              bg-white/10

                              blur-2xl
                            "
                          ></div>

                          <div
                            className="
                              absolute left-0 top-0

                              w-1.5 h-full

                              bg-white
                            "
                          ></div>
                        </>
                      )}

                      {/* HOVER EFFECT */}
                      {!active && (
                        <div
                          className="
                            absolute inset-0

                            opacity-0

                            group-hover:opacity-100

                            bg-gradient-to-r
                            from-emerald-500/10
                            to-cyan-500/10

                            transition-all duration-300
                          "
                        ></div>
                      )}

                      {/* ICON */}
                      <div
                        className={`
                          relative

                          min-w-[24px]

                          text-lg sm:text-xl

                          flex justify-center

                          transition-all duration-300

                          ${
                            active
                              ? "scale-110"
                              : "group-hover:scale-110"
                          }
                        `}
                      >
                        {menu.icon}
                      </div>

                      {/* TEXT */}
                      <span
                        className={`
                          relative

                          font-medium

                          tracking-wide

                          whitespace-nowrap

                          transition-all duration-500

                          ${
                            open
                              ? "opacity-100"
                              : "lg:opacity-0 lg:w-0 overflow-hidden"
                          }
                        `}
                      >
                        {menu.name}
                      </span>

                      {/* DOT */}
                      {active && (
                        <span
                          className="
                            ml-auto

                            w-2 h-2

                            rounded-full

                            bg-white

                            animate-pulse
                          "
                        ></span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* BOTTOM */}
            <div className="pt-5 border-t border-white/10">
           <button
  onClick={handleLogout}
  className="
    group
    w-full
    flex items-center gap-4
    px-4 py-3.5
    rounded-2xl
    bg-red-500/5
    text-red-400
    hover:bg-red-500
    hover:text-white
    hover:shadow-[0_0_30px_rgba(239,68,68,0.35)]
    transition-all duration-300
  "
>
  <FaSignOutAlt
    className="
      text-lg
      group-hover:rotate-12
      transition-all duration-300
    "
  />

  <span
    className={`
      font-medium
      tracking-wide
      whitespace-nowrap
      transition-all duration-500
      ${open ? "opacity-100" : "lg:opacity-0 lg:w-0 overflow-hidden"}
    `}
  >
    Logout
  </span>
</button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;