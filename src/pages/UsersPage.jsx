import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import {
  FaUsers,
  FaTrash,
  FaUserShield,
  FaUser,
  FaSearch,
  FaCrown,
  FaUserCog,
} from "react-icons/fa";

function UsersPage() {

  const [open, setOpen] =
    useState(window.innerWidth >= 1024);

  const [users, setUsers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const token =
    localStorage.getItem("token");

  /* RESPONSIVE SIDEBAR */
  useEffect(() => {

    const handleResize = () => {

      if (window.innerWidth < 1024) {
        setOpen(false);
      } else {
        setOpen(true);
      }
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );

  }, []);

  /* FETCH USERS */
  const fetchUsers = async () => {

    try {

      setLoading(true);

      const res =
        await axios.get(
          "https://inventory-backend-lw0w.onrender.com/api/users",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      setUsers(res.data || []);

    } catch (error) {

      console.log(error);

      alert(
        "Failed to load users"
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    fetchUsers();

  }, []);

  /* DELETE USER */
  const handleDelete =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this user?"
        );

      if (!confirmDelete) return;

      try {

        await axios.delete(
          `https://inventory-backend-lw0w.onrender.com/api/users/${id}`,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        fetchUsers();

      } catch (error) {

        alert(
          "Delete failed"
        );
      }
    };

  /* UPDATE ROLE */
  const handleRole =
    async (id, role) => {

      try {

        await axios.put(
          `https://inventory-backend-lw0w.onrender.com/api/users/${id}`,
          { role },
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        fetchUsers();

      } catch (error) {

        alert(
          "Role update failed"
        );
      }
    };

  /* FILTER */
  const filteredUsers =
    users.filter((user) =>
      user.name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      user.email
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  /* LOADING */
  if (loading) {

    return (

      <div
        className="
          min-h-screen
          bg-[#020617]
          flex items-center justify-center
          text-white
        "
      >

        <div className="text-center">

          <div
            className="
              w-16 h-16
              border-4
              border-emerald-400/30
              border-t-emerald-400
              rounded-full
              animate-spin
              mx-auto
            "
          ></div>

          <p
            className="
              mt-5
              text-lg
              font-semibold
              tracking-wide
            "
          >
            Loading Users...
          </p>

        </div>

      </div>
    );
  }

  return (

    <div
      className="
        min-h-screen
        bg-[#020617]
        overflow-x-hidden
      "
    >

      {/* SIDEBAR */}
      <Sidebar
        open={open}
        setOpen={setOpen}
      />

      {/* MAIN */}
      <div
        className={`
          transition-all duration-300

          ${
            open
              ? "lg:ml-72"
              : "lg:ml-24"
          }

          ml-0
        `}
      >

        {/* NAVBAR */}
        <Navbar
          setOpen={setOpen}
        />

        {/* PAGE */}
        <div
          className="
            relative
            min-h-screen
            overflow-hidden
            p-4 sm:p-6 lg:p-8
          "
        >

          {/* BG EFFECTS */}
          <div
            className="
              absolute top-0 left-0
              w-[500px] h-[500px]
              bg-emerald-500/10
              blur-[140px]
              rounded-full
            "
          ></div>

          <div
            className="
              absolute bottom-0 right-0
              w-[500px] h-[500px]
              bg-cyan-500/10
              blur-[140px]
              rounded-full
            "
          ></div>

          <div className="relative z-10">

            {/* HEADER */}
            <div
              className="
                flex flex-col lg:flex-row
                lg:items-center
                lg:justify-between
                gap-5
                mb-8
              "
            >

              {/* LEFT */}
              <div>

                <div
                  className="
                    flex items-center gap-4
                  "
                >

                  <div className="relative">

                    <div
                      className="
                        absolute inset-0
                        bg-emerald-500
                        blur-2xl
                        opacity-40
                        rounded-3xl
                      "
                    ></div>

                    <div
                      className="
                        relative
                        w-16 h-16
                        rounded-3xl
                        bg-gradient-to-br
                        from-emerald-400
                        via-green-500
                        to-emerald-700
                        flex items-center justify-center
                        text-white
                        text-2xl
                        shadow-[0_0_40px_rgba(16,185,129,0.5)]
                      "
                    >

                      <FaUsers />

                    </div>
                  </div>

                  <div>

                    <h1
                      className="
                        text-3xl sm:text-4xl
                        font-black
                        text-white
                        tracking-wide
                      "
                    >
                      USERS
                    </h1>

                    <p
                      className="
                        text-gray-400
                        mt-1
                      "
                    >
                      Manage users and roles
                    </p>

                  </div>

                </div>
              </div>

              {/* SEARCH */}
              <div
                className="
                  relative
                  w-full
                  lg:w-[360px]
                "
              >

                <FaSearch
                  className="
                    absolute
                    left-5 top-1/2
                    -translate-y-1/2
                    text-emerald-400
                  "
                />

                <input
                  type="text"
                  placeholder="Search users..."
                  value={search}
                  onChange={(e) =>
                    setSearch(
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    h-14
                    pl-14 pr-5

                    rounded-3xl

                    bg-white/5
                    border border-white/10

                    backdrop-blur-xl

                    text-white
                    placeholder:text-gray-500

                    outline-none

                    transition-all duration-300

                    focus:border-emerald-400/40
                    focus:bg-white/10
                  "
                />

              </div>
            </div>

            {/* STATS */}
            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                gap-5
                mb-8
              "
            >

              {/* TOTAL */}
              <div
                className="
                  relative overflow-hidden
                  rounded-3xl
                  border border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  p-6
                "
              >

                <div
                  className="
                    absolute top-0 right-0
                    w-32 h-32
                    bg-emerald-500/10
                    blur-3xl
                    rounded-full
                  "
                ></div>

                <div
                  className="
                    flex items-center justify-between
                  "
                >

                  <div>

                    <p className="text-gray-400">
                      Total Users
                    </p>

                    <h2
                      className="
                        mt-3
                        text-4xl
                        font-black
                        text-white
                      "
                    >
                      {users.length}
                    </h2>

                  </div>

                  <div
                    className="
                      w-14 h-14
                      rounded-2xl
                      bg-emerald-500/10
                      flex items-center justify-center
                      text-emerald-400
                      text-2xl
                    "
                  >

                    <FaUsers />

                  </div>

                </div>
              </div>

              {/* ADMINS */}
              <div
                className="
                  relative overflow-hidden
                  rounded-3xl
                  border border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  p-6
                "
              >

                <div
                  className="
                    absolute top-0 right-0
                    w-32 h-32
                    bg-yellow-500/10
                    blur-3xl
                    rounded-full
                  "
                ></div>

                <div
                  className="
                    flex items-center justify-between
                  "
                >

                  <div>

                    <p className="text-gray-400">
                      Admins
                    </p>

                    <h2
                      className="
                        mt-3
                        text-4xl
                        font-black
                        text-yellow-400
                      "
                    >
                      {
                        users.filter(
                          (u) =>
                            u.role ===
                            "admin"
                        ).length
                      }
                    </h2>

                  </div>

                  <div
                    className="
                      w-14 h-14
                      rounded-2xl
                      bg-yellow-500/10
                      flex items-center justify-center
                      text-yellow-400
                      text-2xl
                    "
                  >

                    <FaCrown />

                  </div>

                </div>
              </div>

              {/* USERS */}
              <div
                className="
                  relative overflow-hidden
                  rounded-3xl
                  border border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  p-6
                "
              >

                <div
                  className="
                    absolute top-0 right-0
                    w-32 h-32
                    bg-cyan-500/10
                    blur-3xl
                    rounded-full
                  "
                ></div>

                <div
                  className="
                    flex items-center justify-between
                  "
                >

                  <div>

                    <p className="text-gray-400">
                      Normal Users
                    </p>

                    <h2
                      className="
                        mt-3
                        text-4xl
                        font-black
                        text-cyan-400
                      "
                    >
                      {
                        users.filter(
                          (u) =>
                            u.role ===
                            "user"
                        ).length
                      }
                    </h2>

                  </div>

                  <div
                    className="
                      w-14 h-14
                      rounded-2xl
                      bg-cyan-500/10
                      flex items-center justify-center
                      text-cyan-400
                      text-2xl
                    "
                  >

                    <FaUser />

                  </div>

                </div>
              </div>

            </div>

            {/* TABLE */}
            <div
              className="
                rounded-[32px]
                border border-white/10
                bg-white/5
                backdrop-blur-2xl
                overflow-hidden
              "
            >

              <div
                className="
                  flex items-center justify-between
                  px-6 py-5
                  border-b border-white/10
                "
              >

                <h2
                  className="
                    text-2xl
                    font-bold
                    text-white
                  "
                >
                  User List
                </h2>

                <div
                  className="
                    px-4 py-2
                    rounded-2xl
                    bg-emerald-500/10
                    border border-emerald-400/20
                    text-emerald-400
                    text-sm
                    font-semibold
                  "
                >
                  {filteredUsers.length} Users
                </div>

              </div>

              <div className="overflow-x-auto">

                <table
                  className="
                    w-full
                    min-w-[900px]
                  "
                >

                  <thead
                    className="
                      bg-white/[0.03]
                    "
                  >

                    <tr
                      className="
                        text-left
                        text-gray-400
                        uppercase
                        text-sm
                      "
                    >

                      <th className="px-6 py-5">
                        User
                      </th>

                      <th className="px-6 py-5">
                        Email
                      </th>

                      <th className="px-6 py-5">
                        Role
                      </th>

                      <th className="px-6 py-5">
                        Actions
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {filteredUsers.map(
                      (user) => (

                      <tr
                        key={user._id}
                        className="
                          border-t border-white/5
                          hover:bg-white/[0.03]
                          transition-all duration-300
                        "
                      >

                        <td className="px-6 py-5">

                          <div
                            className="
                              flex items-center gap-4
                            "
                          >

                            <div
                              className="
                                w-14 h-14
                                rounded-full
                                bg-gradient-to-br
                                from-emerald-400
                                to-cyan-500
                                flex items-center justify-center
                                text-white
                                font-black
                                text-lg
                              "
                            >
                              {
                                user.name
                                  ?.charAt(0)
                                  ?.toUpperCase()
                              }
                            </div>

                            <div>

                              <h3
                                className="
                                  text-white
                                  font-semibold
                                  text-lg
                                "
                              >
                                {user.name}
                              </h3>

                              <p
                                className="
                                  text-gray-500
                                  text-sm
                                "
                              >
                                User ID:
                                {" "}
                                {
                                  user._id?.slice(-6)
                                }
                              </p>

                            </div>

                          </div>

                        </td>

                        <td className="px-6 py-5 text-gray-300">
                          {user.email}
                        </td>

                        <td className="px-6 py-5">

                          <div
                            className="
                              flex items-center gap-3
                            "
                          >

                            <div
                              className={`
                                w-11 h-11
                                rounded-2xl
                                flex items-center justify-center

                                ${
                                  user.role ===
                                  "admin"
                                    ? `
                                      bg-yellow-500/10
                                      text-yellow-400
                                    `
                                    : `
                                      bg-cyan-500/10
                                      text-cyan-400
                                    `
                                }
                              `}
                            >

                              {
                                user.role ===
                                "admin"
                                  ? <FaUserShield />
                                  : <FaUserCog />
                              }

                            </div>

                            <select
                              value={user.role}
                              onChange={(e) =>
                                handleRole(
                                  user._id,
                                  e.target.value
                                )
                              }
                              className="
                                px-4 py-3
                                rounded-2xl
                                bg-[#0f172a]
                                border border-white/10
                                text-white
                                outline-none
                              "
                            >

                              <option value="user">
                                User
                              </option>

                              <option value="admin">
                                Admin
                              </option>

                            </select>

                          </div>

                        </td>

                        <td className="px-6 py-5">

                          <button
                            onClick={() =>
                              handleDelete(
                                user._id
                              )
                            }
                            className="
                              flex items-center gap-3
                              px-5 py-3
                              rounded-2xl
                              bg-red-500/10
                              border border-red-500/20
                              text-red-400
                              hover:bg-red-500
                              hover:text-white
                              transition-all duration-300
                            "
                          >

                            <FaTrash />

                            Delete

                          </button>

                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default UsersPage;