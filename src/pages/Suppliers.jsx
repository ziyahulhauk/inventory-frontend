import { useEffect, useState } from "react";

import axios from "axios";

import {
  FaTruck,
  FaTrash,
  FaPlus,
  FaSearch,
  FaPhoneAlt,
  FaEnvelope,
  FaBuilding,
  FaUserTie,
  FaUsers,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Suppliers() {

  const [open, setOpen] =
    useState(window.innerWidth >= 1024);

  const [suppliers, setSuppliers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [form, setForm] =
    useState({
      name: "",
      company: "",
      phone: "",
      email: "",
    });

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

  /* FETCH */
  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {

    try {

      const res = await axios.get(
        "https://inventory-backend-lw0w.onrender.com/api/suppliers"
      );

      setSuppliers(res.data || []);

    } catch (err) {

      console.log(
        "Fetch Error:",
        err
      );

      setSuppliers([]);

    } finally {

      setLoading(false);

    }
  };

  /* ADD */
  const addSupplier = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "https://inventory-backend-lw0w.onrender.com/api/suppliers",
        form
      );

      setForm({
        name: "",
        company: "",
        phone: "",
        email: "",
      });

      fetchSuppliers();

    } catch (err) {

      console.log(
        "Add Error:",
        err
      );
    }
  };

  /* DELETE */
  const deleteSupplier = async (
    id
  ) => {

    try {

      await axios.delete(
        `https://inventory-backend-lw0w.onrender.com/api/suppliers/${id}`
      );

      fetchSuppliers();

    } catch (err) {

      console.log(
        "Delete Error:",
        err
      );
    }
  };

  /* SEARCH */
  const filteredSuppliers =
    suppliers.filter((s) =>
      s.name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      s.company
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
          relative
          flex items-center justify-center
          h-screen
          overflow-hidden
          bg-[#020617]
        "
      >

        {/* BG */}
        <div
          className="
            absolute inset-0
            bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.15),transparent_30%),linear-gradient(to_bottom,_#020617,_#07111d,_#111827)]
          "
        ></div>

        <div className="relative z-10 text-center">

          <div
            className="
              w-24 h-24
              rounded-full
              border-4 border-emerald-500/20
              border-t-emerald-400
              animate-spin
              mx-auto
            "
          ></div>

          <h2
            className="
              mt-8
              text-2xl
              font-black
              tracking-[4px]
              text-white
            "
          >
            LOADING
          </h2>

          <p className="mt-2 text-gray-400">
            Loading Suppliers...
          </p>

        </div>
      </div>
    );
  }

  return (

    <div
      className="
        relative
        min-h-screen
        overflow-x-hidden
        bg-[#020617]
      "
    >

      {/* BACKGROUND */}
      <div className="fixed inset-0 overflow-hidden">

        <div
          className="
            absolute inset-0
            bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.12),transparent_30%),radial-gradient(circle_at_top_right,_rgba(168,85,247,0.12),transparent_30%),linear-gradient(to_bottom,_#020617,_#07111d,_#111827)]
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
            bg-emerald-500/10
            blur-[140px]
            animate-pulse
          "
        ></div>

        <div
          className="
            absolute bottom-0 right-0
            w-96 h-96
            rounded-full
            bg-purple-500/10
            blur-[140px]
            animate-pulse
          "
          style={{
            animationDuration: "5s",
          }}
        ></div>

      </div>

      {/* SIDEBAR */}
      <Sidebar
        open={open}
        setOpen={setOpen}
      />

      {/* MAIN */}
      <div
        className={`
          relative z-10
          transition-all duration-500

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

        {/* CONTENT */}
        <div className="p-4 sm:p-6 lg:p-8">

          {/* HEADER */}
          <div
            className="
              mb-8
              flex flex-col gap-4
              lg:flex-row
              lg:items-center
              lg:justify-between
            "
          >

            <div>

              <h1
                className="
                  text-4xl sm:text-5xl
                  font-black
                  text-white
                "
              >
                Suppliers
              </h1>

              <p
                className="
                  mt-2
                  text-gray-400
                "
              >
                Manage supplier contacts & companies
              </p>

            </div>

            {/* SEARCH */}
            <div
              className="
                relative
                w-full
                lg:w-[350px]
              "
            >

              <FaSearch
                className="
                  absolute left-4 top-1/2
                  -translate-y-1/2
                  text-emerald-400
                "
              />

              <input
                type="text"
                placeholder="Search suppliers..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="
                  w-full
                  h-14
                  rounded-2xl
                  border border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  pl-12 pr-4
                  text-white
                  outline-none
                  placeholder:text-gray-500
                  focus:border-emerald-400/40
                  transition-all duration-300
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
              gap-5
              mb-8
            "
          >

            {/* TOTAL */}
            <div
              className="
                relative
                overflow-hidden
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

              <div className="relative">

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

                <p className="mt-5 text-gray-400">
                  Total Suppliers
                </p>

                <h2
                  className="
                    mt-2
                    text-4xl
                    font-black
                    text-white
                  "
                >
                  {suppliers.length}
                </h2>

              </div>
            </div>

            {/* COMPANIES */}
            <div
              className="
                relative
                overflow-hidden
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
                  bg-purple-500/10
                  blur-3xl
                  rounded-full
                "
              ></div>

              <div className="relative">

                <div
                  className="
                    w-14 h-14
                    rounded-2xl
                    bg-purple-500/10
                    flex items-center justify-center
                    text-purple-400
                    text-2xl
                  "
                >
                  <FaTruck />
                </div>

                <p className="mt-5 text-gray-400">
                  Active Companies
                </p>

                <h2
                  className="
                    mt-2
                    text-4xl
                    font-black
                    text-purple-400
                  "
                >
                  {
                    [
                      ...new Set(
                        suppliers.map(
                          (s) =>
                            s.company
                        )
                      ),
                    ].length
                  }
                </h2>

              </div>
            </div>

          </div>

          {/* FORM */}
          <form
            onSubmit={addSupplier}
            className="
              relative
              overflow-hidden
              rounded-3xl
              border border-white/10
              bg-white/5
              backdrop-blur-2xl
              p-6
              mb-8
            "
          >

            {/* GLOW */}
            <div
              className="
                absolute top-0 right-0
                w-40 h-40
                rounded-full
                bg-emerald-500/10
                blur-3xl
              "
            ></div>

            {/* HEADER */}
            <div
              className="
                relative
                flex items-center gap-3
                mb-6
              "
            >

              <div
                className="
                  w-12 h-12
                  rounded-2xl
                  bg-emerald-500/10
                  flex items-center justify-center
                  text-emerald-400
                  text-xl
                "
              >
                <FaPlus />
              </div>

              <div>

                <h2
                  className="
                    text-2xl
                    font-black
                    text-white
                  "
                >
                  Add Supplier
                </h2>

                <p className="text-gray-400 text-sm">
                  Create supplier profile
                </p>

              </div>
            </div>

            {/* INPUTS */}
            <div
              className="
                relative
                grid
                grid-cols-1
                md:grid-cols-2
                xl:grid-cols-5
                gap-5
              "
            >

              {/* NAME */}
              <div>

                <label className="block mb-2 text-sm text-gray-400">
                  Supplier Name
                </label>

                <div className="relative">

                  <FaUserTie
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2
                      text-emerald-400
                    "
                  />

                  <input
                    type="text"
                    placeholder="Enter name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name:
                          e.target.value,
                      })
                    }
                    className="
                      w-full
                      h-14
                      rounded-2xl
                      border border-white/10
                      bg-white/5
                      pl-12 pr-4
                      text-white
                      outline-none
                      placeholder:text-gray-500
                      focus:border-emerald-400/40
                    "
                    required
                  />

                </div>
              </div>

              {/* COMPANY */}
              <div>

                <label className="block mb-2 text-sm text-gray-400">
                  Company
                </label>

                <div className="relative">

                  <FaBuilding
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2
                      text-purple-400
                    "
                  />

                  <input
                    type="text"
                    placeholder="Company name"
                    value={form.company}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        company:
                          e.target.value,
                      })
                    }
                    className="
                      w-full
                      h-14
                      rounded-2xl
                      border border-white/10
                      bg-white/5
                      pl-12 pr-4
                      text-white
                      outline-none
                      placeholder:text-gray-500
                      focus:border-purple-400/40
                    "
                    required
                  />

                </div>
              </div>

              {/* PHONE */}
              <div>

                <label className="block mb-2 text-sm text-gray-400">
                  Phone
                </label>

                <div className="relative">

                  <FaPhoneAlt
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2
                      text-cyan-400
                    "
                  />

                  <input
                    type="text"
                    placeholder="Phone number"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone:
                          e.target.value,
                      })
                    }
                    className="
                      w-full
                      h-14
                      rounded-2xl
                      border border-white/10
                      bg-white/5
                      pl-12 pr-4
                      text-white
                      outline-none
                      placeholder:text-gray-500
                      focus:border-cyan-400/40
                    "
                    required
                  />

                </div>
              </div>

              {/* EMAIL */}
              <div>

                <label className="block mb-2 text-sm text-gray-400">
                  Email
                </label>

                <div className="relative">

                  <FaEnvelope
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2
                      text-pink-400
                    "
                  />

                  <input
                    type="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email:
                          e.target.value,
                      })
                    }
                    className="
                      w-full
                      h-14
                      rounded-2xl
                      border border-white/10
                      bg-white/5
                      pl-12 pr-4
                      text-white
                      outline-none
                      placeholder:text-gray-500
                      focus:border-pink-400/40
                    "
                    required
                  />

                </div>
              </div>

              {/* BUTTON */}
              <div className="flex items-end">

                <button
                  type="submit"
                  className="
                    w-full
                    h-14
                    rounded-2xl
                    bg-gradient-to-r
                    from-emerald-500
                    via-green-500
                    to-purple-500
                    text-white
                    font-bold
                    shadow-[0_0_30px_rgba(16,185,129,0.35)]
                    hover:scale-[1.02]
                    transition-all duration-300
                  "
                >
                  Add Supplier
                </button>

              </div>
            </div>
          </form>

          {/* CARDS */}
          <div
            className="
              grid
              sm:grid-cols-2
              xl:grid-cols-3
              2xl:grid-cols-4
              gap-6
            "
          >

            {filteredSuppliers.length >
            0 ? (

              filteredSuppliers.map(
                (s, index) => (

                  <div
                    key={s._id}
                    className="
                      relative
                      overflow-hidden
                      rounded-3xl
                      border border-white/10
                      bg-white/5
                      backdrop-blur-xl
                      p-6
                      transition-all duration-500
                      hover:scale-[1.03]
                      hover:border-emerald-400/30
                    "
                  >

                    {/* GLOW */}
                    <div
                      className="
                        absolute top-0 right-0
                        w-32 h-32
                        rounded-full
                        bg-emerald-500/10
                        blur-3xl
                      "
                    ></div>

                    {/* PROFILE */}
                    <div className="relative">

                      <div
                        className="
                          w-16 h-16
                          rounded-2xl
                          bg-gradient-to-br
                          from-emerald-400
                          to-cyan-500
                          flex items-center justify-center
                          text-white
                          text-2xl
                          font-black
                          shadow-[0_0_25px_rgba(16,185,129,0.35)]
                        "
                      >
                        {
                          s.name?.charAt(
                            0
                          )
                        }
                      </div>

                      <h2
                        className="
                          mt-5
                          text-2xl
                          font-black
                          text-white
                        "
                      >
                        {s.name}
                      </h2>

                      <p
                        className="
                          mt-1
                          text-emerald-400
                          font-medium
                        "
                      >
                        {s.company}
                      </p>

                    </div>

                    {/* INFO */}
                    <div className="mt-6 space-y-4">

                      <div
                        className="
                          flex items-center gap-3
                          rounded-2xl
                          border border-white/5
                          bg-white/[0.03]
                          px-4 py-3
                        "
                      >

                        <div
                          className="
                            w-10 h-10
                            rounded-xl
                            bg-cyan-500/10
                            flex items-center justify-center
                            text-cyan-400
                          "
                        >
                          <FaPhoneAlt />
                        </div>

                        <div>

                          <p className="text-xs text-gray-500">
                            PHONE
                          </p>

                          <h3 className="text-white font-medium">
                            {s.phone}
                          </h3>

                        </div>
                      </div>

                      <div
                        className="
                          flex items-center gap-3
                          rounded-2xl
                          border border-white/5
                          bg-white/[0.03]
                          px-4 py-3
                        "
                      >

                        <div
                          className="
                            w-10 h-10
                            rounded-xl
                            bg-pink-500/10
                            flex items-center justify-center
                            text-pink-400
                          "
                        >
                          <FaEnvelope />
                        </div>

                        <div className="min-w-0">

                          <p className="text-xs text-gray-500">
                            EMAIL
                          </p>

                          <h3
                            className="
                              text-white
                              font-medium
                              truncate
                            "
                          >
                            {s.email}
                          </h3>

                        </div>
                      </div>

                    </div>

                    {/* FOOTER */}
                    <div
                      className="
                        mt-6
                        flex items-center justify-between
                      "
                    >

                      <span
                        className="
                          px-4 py-2
                          rounded-full
                          bg-emerald-500/10
                          text-emerald-400
                          text-sm
                          font-semibold
                        "
                      >
                        Supplier #
                        {index + 1}
                      </span>

                      <button
                        onClick={() =>
                          deleteSupplier(
                            s._id
                          )
                        }
                        className="
                          w-11 h-11
                          rounded-2xl
                          bg-red-500/10
                          flex items-center justify-center
                          text-red-400
                          hover:bg-red-500
                          hover:text-white
                          hover:scale-110
                          transition-all duration-300
                        "
                      >
                        <FaTrash />
                      </button>

                    </div>
                  </div>
                )
              )

            ) : (

              <div
                className="
                  col-span-full
                  text-center
                  py-20
                  rounded-3xl
                  border border-white/10
                  bg-white/5
                  backdrop-blur-xl
                "
              >

                <div
                  className="
                    w-24 h-24
                    mx-auto
                    rounded-full
                    bg-white/5
                    flex items-center justify-center
                    text-4xl
                    text-gray-500
                  "
                >
                  <FaTruck />
                </div>

                <h2
                  className="
                    mt-6
                    text-3xl
                    font-black
                    text-white
                  "
                >
                  No Suppliers Found
                </h2>

                <p className="mt-2 text-gray-400">
                  Add suppliers to manage them here
                </p>

              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default Suppliers;