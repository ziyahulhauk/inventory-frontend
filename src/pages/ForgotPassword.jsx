import { useState } from "react";

import {
  FaEnvelope,
  FaArrowLeft,
  FaKey,
  FaShieldAlt,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import axios from "axios";

function ForgotPassword() {
  const [email, setEmail] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      setError("");
      setMessage("");

      await axios.post(
        "https://inventory-backend-lw0w.onrender.com/api/auth/forgot-password",
        { email }
      );

      setMessage(
        "Password reset link sent to your email"
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong"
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
        {/* MAIN GRADIENT */}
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

        {/* GLOW EFFECTS */}
        <div
          className="
            absolute
            -top-20
            -left-20

            w-96
            h-96

            rounded-full

            bg-emerald-500/20

            blur-[120px]

            animate-pulse
          "
        ></div>

        <div
          className="
            absolute
            bottom-0
            right-0

            w-96
            h-96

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

      {/* CARD */}
      <div
        className="
          relative
          z-10

          w-full
          max-w-md

          overflow-hidden

          rounded-[32px]

          border
          border-white/10

          bg-white/5

          backdrop-blur-2xl

          p-8
          sm:p-10

          shadow-[0_0_50px_rgba(0,0,0,0.5)]
        "
      >
        {/* TOP GLOW */}
        <div
          className="
            absolute
            top-0
            right-0

            w-40
            h-40

            rounded-full

            bg-cyan-500/10

            blur-3xl
          "
        ></div>

        {/* LOGO */}
        <div className="flex justify-center">
          <div
            className="
              relative

              w-24
              h-24

              rounded-3xl

              bg-gradient-to-br
              from-emerald-400
              via-emerald-500
              to-cyan-500

              flex
              items-center
              justify-center

              shadow-[0_0_40px_rgba(16,185,129,0.35)]

              text-white
              text-4xl
            "
          >
            <FaShieldAlt />
          </div>
        </div>

        {/* TITLE */}
        <div className="text-center mt-8">
          <h1
            className="
              text-4xl
              sm:text-5xl

              font-black

              tracking-tight

              text-white
            "
          >
            Reset Password
          </h1>

          <p
            className="
              mt-4

              text-gray-400

              text-sm
              sm:text-base
            "
          >
            Enter your registered email to receive
            a password reset link
          </p>
        </div>

        {/* SUCCESS */}
        {message && (
          <div
            className="
              mt-6

              rounded-2xl

              border
              border-emerald-500/20

              bg-emerald-500/10

              p-4

              text-sm
              text-emerald-400

              backdrop-blur-xl
            "
          >
            {message}
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div
            className="
              mt-6

              rounded-2xl

              border
              border-red-500/20

              bg-red-500/10

              p-4

              text-sm
              text-red-400

              backdrop-blur-xl
            "
          >
            {error}
          </div>
        )}

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6"
        >
          {/* EMAIL */}
          <div>
            <label
              className="
                mb-2
                block

                text-sm
                font-semibold

                text-white
              "
            >
              Email Address
            </label>

            <div
              className="
                flex
                items-center
                gap-3

                rounded-2xl

                border
                border-white/10

                bg-white/5

                px-4
                py-4

                transition-all
                duration-300

                focus-within:border-emerald-400/40
                focus-within:bg-white/[0.07]
              "
            >
              <FaEnvelope
                className="
                  text-emerald-400
                  text-lg
                "
              />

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
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />
            </div>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="
              group

              relative

              w-full

              overflow-hidden

              rounded-2xl

              bg-gradient-to-r
              from-emerald-500
              to-cyan-500

              py-4

              font-bold
              text-white

              shadow-[0_10px_30px_rgba(16,185,129,0.25)]

              transition-all
              duration-300

              hover:scale-[1.02]
            "
          >
            <span className="relative z-10">
              {loading
                ? "Sending Reset Link..."
                : "Send Reset Link"}
            </span>

            <div
              className="
                absolute
                inset-0

                bg-white/10

                opacity-0

                group-hover:opacity-100

                transition-opacity
                duration-300
              "
            ></div>
          </button>
        </form>

        {/* BACK BUTTON */}
        <Link
          to="/login"
          className="
            mt-8

            flex
            items-center
            justify-center
            gap-2

            text-sm
            font-medium

            text-emerald-400

            hover:text-emerald-300

            transition-colors
            duration-300
          "
        >
          <FaArrowLeft />

          Back to Login
        </Link>

        {/* FOOTER */}
        <div
          className="
            mt-8

            border-t
            border-white/10

            pt-6

            text-center
          "
        >
          <div
            className="
              inline-flex
              items-center
              gap-2

              rounded-full

              border
              border-cyan-500/20

              bg-cyan-500/10

              px-4
              py-2

              text-xs
              font-medium

              text-cyan-300
            "
          >
            <FaKey />

            Secure Password Recovery
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;