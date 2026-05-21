import { useEffect, useState } from "react";

import axios from "axios";

import {
  FaLayerGroup,
  FaTrash,
  FaPlus,
  FaSearch,
  FaTags,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Categories() {

  const [open, setOpen] =
    useState(window.innerWidth >= 1024);

  const [categories, setCategories] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [form, setForm] =
    useState({
      name: "",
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
    fetchCategories();
  }, []);

  const fetchCategories = async () => {

    try {

      const res = await axios.get(
        "https://inventory-backend-lw0w.onrender.com/api/categories"
      );

      setCategories(res.data || []);

    } catch (err) {

      console.log(
        "Fetch Error:",
        err
      );

      setCategories([]);

    } finally {

      setLoading(false);

    }
  };

  /* ADD */
  const addCategory = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "https://inventory-backend-lw0w.onrender.com/api/categories",
        form
      );

      setForm({
        name: "",
      });

      fetchCategories();

    } catch (err) {

      console.log(
        "Add Error:",
        err
      );
    }
  };

  /* DELETE */
  const deleteCategory = async (
    id
  ) => {

    try {

      await axios.delete(
        `https://inventory-backend-lw0w.onrender.com/api/categories/${id}`
      );

      fetchCategories();

    } catch (err) {

      console.log(
        "Delete Error:",
        err
      );
    }
  };

  /* FILTER */
  const filteredCategories =
    categories.filter((c) =>
      c.name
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
            bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(6,182,212,0.15),transparent_30%),linear-gradient(to_bottom,_#020617,_#07111d,_#111827)]
          "
        ></div>

        <div className="relative z-10 text-center">

          <div
            className="
              w-24 h-24
              rounded-full
              border-4 border-cyan-500/20
              border-t-cyan-400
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
            Loading Categories...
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

      {/* BG */}
      <div className="fixed inset-0 overflow-hidden">

        <div
          className="
            absolute inset-0
            bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.12),transparent_30%),radial-gradient(circle_at_top_right,_rgba(6,182,212,0.12),transparent_30%),linear-gradient(to_bottom,_#020617,_#07111d,_#111827)]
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
            bg-cyan-500/10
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
                Categories
              </h1>

              <p
                className="
                  mt-2
                  text-gray-400
                "
              >
                Manage all inventory categories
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
                placeholder="Search categories..."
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

          {/* ADD FORM */}
          <form
            onSubmit={addCategory}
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
                  Add Category
                </h2>

                <p className="text-gray-400 text-sm">
                  Create new category
                </p>

              </div>
            </div>

            {/* INPUT */}
            <div
              className="
                relative
                grid
                grid-cols-1
                lg:grid-cols-[1fr_220px]
                gap-5
              "
            >

              <div>

                <label
                  className="
                    block
                    mb-2
                    text-sm
                    text-gray-400
                  "
                >
                  Category Name
                </label>

                <div className="relative">

                  <FaTags
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2
                      text-cyan-400
                    "
                  />

                  <input
                    type="text"
                    placeholder="Enter category name"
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
                      focus:border-cyan-400/40
                      transition-all duration-300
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
                    to-cyan-500
                    text-white
                    font-bold
                    shadow-[0_0_30px_rgba(16,185,129,0.35)]
                    hover:scale-[1.02]
                    transition-all duration-300
                  "
                >
                  Add Category
                </button>

              </div>
            </div>
          </form>

          {/* CATEGORY GRID */}
          <div
            className="
              grid
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
              gap-6
            "
          >

            {filteredCategories.length >
            0 ? (

              filteredCategories.map(
                (c, index) => (

                  <div
                    key={c._id}
                    className="
                      relative
                      overflow-hidden
                      rounded-3xl
                      border border-white/10
                      bg-white/5
                      backdrop-blur-2xl
                      p-6
                      transition-all duration-300
                      hover:-translate-y-2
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

                    {/* ICON */}
                    <div
                      className="
                        relative
                        w-16 h-16
                        rounded-2xl
                        bg-gradient-to-br
                        from-emerald-500/20
                        to-cyan-500/20
                        flex items-center justify-center
                        text-2xl
                        text-emerald-400
                        mb-5
                      "
                    >
                      <FaLayerGroup />
                    </div>

                    {/* TEXT */}
                    <div className="relative">

                      <p className="text-gray-500 text-xs mb-1">
                        CATEGORY #
                        {index + 1}
                      </p>

                      <h2
                        className="
                          text-xl
                          font-bold
                          text-white
                          break-words
                        "
                      >
                        {c.name}
                      </h2>

                    </div>

                    {/* BUTTON */}
                    <button
                      onClick={() =>
                        deleteCategory(
                          c._id
                        )
                      }
                      className="
                        relative
                        mt-6
                        w-full
                        h-12
                        rounded-2xl
                        bg-red-500/10
                        border border-red-500/20
                        flex items-center justify-center gap-2
                        text-red-400
                        font-semibold
                        transition-all duration-300
                        hover:bg-red-500
                        hover:text-white
                      "
                    >

                      <FaTrash />

                      Delete

                    </button>

                  </div>
                )
              )

            ) : (

              <div
                className="
                  col-span-full
                  text-center
                  py-20
                "
              >

                <div
                  className="
                    w-24 h-24
                    rounded-full
                    bg-white/5
                    border border-white/10
                    flex items-center justify-center
                    text-4xl
                    text-gray-500
                    mx-auto
                  "
                >
                  <FaLayerGroup />
                </div>

                <h2
                  className="
                    mt-6
                    text-2xl
                    font-bold
                    text-white
                  "
                >
                  No Categories Found
                </h2>

                <p className="mt-2 text-gray-400">
                  Add your first category
                </p>

              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default Categories;