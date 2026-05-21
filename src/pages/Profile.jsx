import { useEffect, useState } from "react";
import axios from "axios";
import { useRef } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaCamera,
  FaShieldAlt,
  FaCrown,
  FaCheckCircle,
} from "react-icons/fa";

function Profile() {

  const [open, setOpen] =
    useState(window.innerWidth >= 1024);

  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const token =
    localStorage.getItem("token");

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: "",
    });
    const fileInputRef = useRef(null);

  /* SIDEBAR RESPONSIVE */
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

  /* FETCH PROFILE */
  const fetchProfile =
    async () => {

      try {

        setLoading(true);

        const res =
          await axios.get(
            "https://inventory-backend-lw0w.onrender.com/api/users/profile",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setUser(res.data);

        setForm({
          name:
            res.data.name || "",
          email:
            res.data.email || "",
          password: "",
        });

      } catch (error) {

        console.log(error);

        alert(
          "Failed to load profile"
        );

      } finally {

        setLoading(false);

      }
    };

  useEffect(() => {

    fetchProfile();

  }, []);

  /* UPDATE PROFILE */
  const handleUpdate =
    async (e) => {

      e.preventDefault();

      try {

        setSaving(true);

        await axios.put(
          "https://inventory-backend-lw0w.onrender.com/api/users/profile",
          form,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        alert(
          "Profile updated successfully"
        );

        fetchProfile();

      } catch (error) {

        alert(
          "Update failed"
        );

      } finally {

        setSaving(false);

      }
    };
    const handleCameraClick = () => {
  fileInputRef.current.click();
};
    const handleImageChange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append("profileImage", file);

  try {
    setSaving(true);

    await axios.put(
      "https://inventory-backend-lw0w.onrender.com/api/users/profile-image",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    alert("Profile image updated");

    fetchProfile(); // refresh user
  } catch (err) {
    console.log(err);
    alert("Image upload failed");
  } finally {
    setSaving(false);
  }
};

  /* LOADING */
  if (loading) {

    return (

      <div
        className="
          min-h-screen
          bg-[#020617]
          flex items-center justify-center
        "
      >

        <div className="text-center">

          <div
            className="
              w-16 h-16
              border-4
              border-emerald-400/20
              border-t-emerald-400
              rounded-full
              animate-spin
              mx-auto
            "
          ></div>

          <p
            className="
              mt-5
              text-white
              text-lg
              font-semibold
            "
          >
            Loading Profile...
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

          {/* BG EFFECT */}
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
          <input
  type="file"
  ref={fileInputRef}
  accept="image/*"
  hidden
  onChange={handleImageChange}
/>

          <div className="relative z-10">

            {/* TITLE */}
            <div className="mb-8">

              <h1
                className="
                  text-3xl sm:text-4xl lg:text-5xl
                  font-black
                  text-white
                "
              >
                MY PROFILE
              </h1>

              <p
                className="
                  mt-2
                  text-gray-400
                "
              >
                Manage your account information
              </p>

            </div>

            {/* PROFILE CARD */}
            <div
              className="
                rounded-[36px]
                border border-white/10
                bg-white/5
                backdrop-blur-2xl
                overflow-hidden
                shadow-[0_20px_80px_rgba(0,0,0,0.45)]
              "
            >

              <div
                className="
                  grid
                  lg:grid-cols-[350px_1fr]
                "
              >

                {/* LEFT */}
                <div
                  className="
                    relative
                    p-8

                    border-b
                    lg:border-b-0
                    lg:border-r

                    border-white/10

                    bg-gradient-to-b
                    from-emerald-500/10
                    to-transparent
                  "
                >

                  <div
                    className="
                      absolute
                      top-0 left-1/2
                      -translate-x-1/2

                      w-72 h-72
                      bg-emerald-500/20
                      blur-[120px]
                      rounded-full
                    "
                  ></div>

                  <div className="relative z-10">

                    {/* IMAGE */}
                    <div
                      className="
                        relative
                        w-fit
                        mx-auto
                      "
                    >

                      <div
                        className="
                          absolute inset-0
                          bg-emerald-500
                          blur-3xl
                          opacity-40
                          rounded-full
                        "
                      ></div>

                      <img
                        src={
                          user?.profileImage ||
                          "https://i.pravatar.cc/200"
                        }
                        alt="profile"
                        className="
                          relative
                          w-40 h-40
                          rounded-full
                          object-cover

                          border-4 border-emerald-400

                          shadow-[0_0_40px_rgba(16,185,129,0.5)]
                        "
                      />

                      {/* CAMERA */}
                  <button
  onClick={handleCameraClick}
  className="
    absolute bottom-2 right-2
    w-12 h-12
    rounded-full
    bg-emerald-500
    text-white
    flex items-center justify-center
    hover:scale-110
    transition-all duration-300
  "
>
  <FaCamera />
</button>

                    </div>

                    {/* INFO */}
                    <div className="mt-8 text-center">

                      <h2
                        className="
                          text-3xl
                          font-black
                          text-white
                        "
                      >
                        {user?.name}
                      </h2>

                      <p
                        className="
                          mt-2
                          text-gray-400
                        "
                      >
                        {user?.email}
                      </p>

                      {/* ROLE */}
                      <div
                        className="
                          mt-6

                          inline-flex
                          items-center
                          gap-3

                          px-5 py-3

                          rounded-2xl

                          bg-white/5
                          border border-white/10
                        "
                      >

                        <div
                          className={`
                            w-12 h-12
                            rounded-2xl

                            flex items-center justify-center

                            ${
                              user?.role === "admin"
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
                            user?.role === "admin"
                              ? <FaCrown />
                              : <FaShieldAlt />
                          }

                        </div>

                        <div className="text-left">

                          <p
                            className="
                              text-xs
                              text-gray-500
                              uppercase
                            "
                          >
                            Role
                          </p>

                          <h3
                            className={`
                              text-lg
                              font-bold

                              ${
                                user?.role === "admin"
                                  ? "text-yellow-400"
                                  : "text-cyan-400"
                              }
                            `}
                          >
                            {user?.role}
                          </h3>

                        </div>

                      </div>

                      {/* STATUS */}
                      <div
                        className="
                          mt-5

                          flex items-center justify-center
                          gap-2

                          text-green-400
                          text-sm
                        "
                      >

                        <FaCheckCircle />

                        Active Account

                      </div>

                    </div>

                  </div>

                </div>

                {/* RIGHT */}
                <div className="p-6 sm:p-8 lg:p-10">

                  <div className="mb-8">

                    <h2
                      className="
                        text-3xl
                        font-black
                        text-white
                      "
                    >
                      EDIT PROFILE
                    </h2>

                    <p
                      className="
                        mt-2
                        text-gray-400
                      "
                    >
                      Update your personal details
                    </p>

                  </div>

                  {/* FORM */}
                  <form
                    onSubmit={handleUpdate}
                    className="space-y-6"
                  >

                    {/* NAME */}
                    <div>

                      <label
                        className="
                          block
                          mb-3
                          text-gray-300
                          font-semibold
                        "
                      >
                        Full Name
                      </label>

                      <div className="relative">

                        <FaUser
                          className="
                            absolute
                            left-5 top-1/2
                            -translate-y-1/2
                            text-emerald-400
                          "
                        />

                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              name:
                                e.target.value,
                            })
                          }
                          placeholder="Enter your name"
                          className="
                            w-full
                            h-16

                            pl-14 pr-5

                            rounded-3xl

                            bg-white/5
                            border border-white/10

                            text-white
                            placeholder:text-gray-500

                            outline-none

                            focus:border-emerald-400/40
                            focus:bg-white/10

                            transition-all duration-300
                          "
                        />

                      </div>

                    </div>

                    {/* EMAIL */}
                    <div>

                      <label
                        className="
                          block
                          mb-3
                          text-gray-300
                          font-semibold
                        "
                      >
                        Email
                      </label>

                      <div className="relative">

                        <FaEnvelope
                          className="
                            absolute
                            left-5 top-1/2
                            -translate-y-1/2
                            text-cyan-400
                          "
                        />

                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              email:
                                e.target.value,
                            })
                          }
                          placeholder="Enter email"
                          className="
                            w-full
                            h-16

                            pl-14 pr-5

                            rounded-3xl

                            bg-white/5
                            border border-white/10

                            text-white
                            placeholder:text-gray-500

                            outline-none

                            focus:border-cyan-400/40
                            focus:bg-white/10

                            transition-all duration-300
                          "
                        />

                      </div>

                    </div>

                    {/* PASSWORD */}
                    <div>

                      <label
                        className="
                          block
                          mb-3
                          text-gray-300
                          font-semibold
                        "
                      >
                        New Password
                      </label>

                      <div className="relative">

                        <FaLock
                          className="
                            absolute
                            left-5 top-1/2
                            -translate-y-1/2
                            text-pink-400
                          "
                        />

                        <input
                          type="password"
                          value={form.password}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              password:
                                e.target.value,
                            })
                          }
                          placeholder="Enter password"
                          className="
                            w-full
                            h-16

                            pl-14 pr-5

                            rounded-3xl

                            bg-white/5
                            border border-white/10

                            text-white
                            placeholder:text-gray-500

                            outline-none

                            focus:border-pink-400/40
                            focus:bg-white/10

                            transition-all duration-300
                          "
                        />

                      </div>

                    </div>

                    {/* BUTTON */}
                    <button
                      type="submit"
                      disabled={saving}
                      className="
                        w-full
                        h-16

                        rounded-3xl

                        bg-gradient-to-r
                        from-emerald-500
                        via-green-500
                        to-emerald-700

                        text-white
                        text-lg
                        font-bold

                        shadow-[0_10px_40px_rgba(16,185,129,0.45)]

                        hover:scale-[1.02]

                        transition-all duration-300

                        disabled:opacity-50
                      "
                    >

                      {
                        saving
                          ? "Updating..."
                          : "Update Profile"
                      }

                    </button>

                  </form>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;