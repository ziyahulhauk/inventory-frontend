import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserShield,
} from "react-icons/fa";

import { loginUser } from "../api/authApi";

function Login() {
  const [showPassword, setShowPassword] =
    useState(false);

  const [remember, setRemember] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] = useState({
    email:
      localStorage.getItem(
        "rememberEmail"
      ) || "",
    password: "",
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data =
        await loginUser(form);

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      if (remember) {
        localStorage.setItem(
          "rememberEmail",
          form.email
        );
      } else {
        localStorage.removeItem(
          "rememberEmail"
        );
      }

      alert("Login Success");

      window.location.href =
        "/dashboard";
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        relative
        min-h-screen
        overflow-hidden

        bg-[#020617]

        flex items-center
        justify-center

        px-4
      "
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">
        {/* GRADIENT */}
        <div
          className="
            absolute inset-0

            bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(6,182,212,0.18),transparent_30%),linear-gradient(to_bottom,_#020617,_#07111d,_#111827)]
          "
        ></div>

        {/* GRID */}
        <div
          className="
            absolute inset-0

            opacity-[0.05]

            bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)]

            bg-[size:45px_45px]
          "
        ></div>

        {/* GLOW */}
        <div
          className="
            absolute -top-20 -left-20

            w-96 h-96

            rounded-full

            bg-emerald-500/20

            blur-[120px]

            animate-pulse
          "
        ></div>

        <div
          className="
            absolute bottom-0 right-0

            w-96 h-96

            rounded-full

            bg-cyan-500/20

            blur-[120px]

            animate-pulse
          "
          style={{
            animationDuration: "5s",
          }}
        ></div>
      </div>

      {/* LOGIN CARD */}
      <div
        className="
          relative z-10

          w-full
          max-w-md

          rounded-[32px]

          border border-white/10

          bg-white/5

          backdrop-blur-2xl

          p-8 sm:p-10

          shadow-2xl
        "
      >
        {/* LOGO */}
        <div className="flex justify-center">
          <div
            className="
              w-20 h-20

              rounded-3xl

              bg-gradient-to-br
              from-emerald-400
              via-emerald-500
              to-cyan-500

              flex items-center
              justify-center

              text-white
              text-3xl
            "
          >
            <FaUserShield />
          </div>
        </div>

        {/* TITLE */}
        <div className="text-center mt-6">
          <h1
            className="
              text-4xl
              font-black

              text-white
            "
          >
            Welcome Back
          </h1>

          <p
            className="
              mt-3

              text-gray-400
            "
          >
            Login to your admin dashboard
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleLogin}
          className="mt-8 space-y-5"
        >
          {/* EMAIL */}
          <div>
            <label
              className="
                mb-2 block

                text-sm
                font-medium

                text-white
              "
            >
              Email Address
            </label>

            <div
              className="
                flex items-center gap-3

                rounded-2xl

                border border-white/10

                bg-white/5

                px-4
                py-3
              "
            >
              <FaEnvelope className="text-emerald-400" />

              <input
                type="email"
                placeholder="Enter your email"
                className="
                  w-full
                  bg-transparent
                  outline-none

                  text-white

                  placeholder:text-gray-500
                "
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label
              className="
                mb-2 block

                text-sm
                font-medium

                text-white
              "
            >
              Password
            </label>

            <div
              className="
                flex items-center gap-3

                rounded-2xl

                border border-white/10

                bg-white/5

                px-4
                py-3
              "
            >
              <FaLock className="text-cyan-400" />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter password"
                className="
                  w-full
                  bg-transparent
                  outline-none

                  text-white

                  placeholder:text-gray-500
                "
                value={form.password}
                onChange={(e) =>
                  setForm({
                    ...form,
                    password:
                      e.target.value,
                  })
                }
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="
                  text-gray-400
                "
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>
            </div>
          </div>

          {/* REMEMBER + FORGOT */}
          <div
            className="
              flex items-center
              justify-between
            "
          >
            <label
              className="
                flex items-center gap-2

                text-sm

                text-gray-300
              "
            >
              <input
                type="checkbox"
                checked={remember}
                onChange={() =>
                  setRemember(!remember)
                }
              />

              Remember Me
            </label>

            <Link
              to="/forgot-password"
              className="
                text-sm
                font-medium

                text-emerald-400

                hover:text-emerald-300
                hover:underline
              "
            >
              Forgot Password?
            </Link>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full

              rounded-2xl

              bg-gradient-to-r
              from-emerald-500
              to-cyan-500

              py-3.5

              font-bold
              text-white

              shadow-lg

              hover:scale-[1.02]

              transition-all duration-300
            "
          >
            {loading
              ? "Please wait..."
              : "Login"}
          </button>
        </form>

        {/* REGISTER */}
        <p
          className="
            mt-8
            text-center
            text-sm

            text-gray-400
          "
        >
          Don’t have an account?{" "}

          <Link
            to="/register"
            className="
              font-semibold
              text-emerald-400

              hover:text-emerald-300
              hover:underline
            "
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;