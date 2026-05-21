import { useEffect, useState } from "react";

import axios from "axios";

import {
  FaBoxOpen,
  FaTrash,
  FaPlus,
  FaRupeeSign,
  FaCube,
  FaSearch,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Products() {
  const [open, setOpen] =
    useState(window.innerWidth >= 1024);

  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [form, setForm] =
    useState({
      name: "",
      price: "",
      quantity: "",
    });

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

  /* FETCH PRODUCTS */
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "https://inventory-backend-lw0w.onrender.com/api/inventory"
      );

      setProducts(res.data || []);
    } catch (err) {
      console.log(
        "Fetch Error:",
        err
      );

      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  /* ADD PRODUCT */
  const addProduct = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "https://inventory-backend-lw0w.onrender.com/api/inventory",
        form
      );

      setForm({
        name: "",
        price: "",
        quantity: "",
      });

      fetchProducts();
    } catch (err) {
      console.log(
        "Add Error:",
        err
      );
    }
  };

  /* DELETE PRODUCT */
  const deleteProduct = async (
    id
  ) => {
    try {
      await axios.delete(
        `https://inventory-backend-lw0w.onrender.com/api/inventory/${id}`
      );

      fetchProducts();
    } catch (err) {
      console.log(
        "Delete Error:",
        err
      );
    }
  };

  /* SEARCH FILTER */
  const filteredProducts =
    products.filter((p) =>
      p.name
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
            Loading Products...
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
        {/* MAIN */}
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
                Products
              </h1>

              <p
                className="
                  mt-2

                  text-gray-400
                "
              >
                Manage your inventory products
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
                placeholder="Search products..."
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
            onSubmit={addProduct}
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
                  Add Product
                </h2>

                <p className="text-gray-400 text-sm">
                  Create inventory item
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
                xl:grid-cols-4

                gap-5
              "
            >
              {/* NAME */}
              <div>
                <label
                  className="
                    block

                    mb-2

                    text-sm

                    text-gray-400
                  "
                >
                  Product Name
                </label>

                <input
                  type="text"
                  placeholder="Enter product name"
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

                    px-4

                    text-white

                    outline-none

                    placeholder:text-gray-500

                    focus:border-emerald-400/40

                    transition-all duration-300
                  "
                  required
                />
              </div>

              {/* PRICE */}
              <div>
                <label
                  className="
                    block

                    mb-2

                    text-sm

                    text-gray-400
                  "
                >
                  Price
                </label>

                <div className="relative">
                  <FaRupeeSign
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2

                      text-green-400
                    "
                  />

                  <input
                    type="number"
                    placeholder="0"
                    value={form.price}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        price:
                          e.target.value,
                      })
                    }
                    className="
                      w-full

                      h-14

                      rounded-2xl

                      border border-white/10

                      bg-white/5

                      pl-10 pr-4

                      text-white

                      outline-none

                      placeholder:text-gray-500

                      focus:border-green-400/40

                      transition-all duration-300
                    "
                    required
                  />
                </div>
              </div>

              {/* QUANTITY */}
              <div>
                <label
                  className="
                    block

                    mb-2

                    text-sm

                    text-gray-400
                  "
                >
                  Quantity
                </label>

                <div className="relative">
                  <FaCube
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2

                      text-cyan-400
                    "
                  />

                  <input
                    type="number"
                    placeholder="0"
                    value={form.quantity}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        quantity:
                          e.target.value,
                      })
                    }
                    className="
                      w-full

                      h-14

                      rounded-2xl

                      border border-white/10

                      bg-white/5

                      pl-10 pr-4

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
              <div
                className="
                  flex items-end
                "
              >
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
                  Add Product
                </button>
              </div>
            </div>
          </form>

          {/* TABLE */}
          <div
            className="
              relative

              overflow-hidden

              rounded-3xl

              border border-white/10

              bg-white/5

              backdrop-blur-2xl
            "
          >
            {/* GLOW */}
            <div
              className="
                absolute top-0 right-0

                w-52 h-52

                rounded-full

                bg-cyan-500/10

                blur-3xl
              "
            ></div>

            {/* HEADER */}
            <div
              className="
                relative

                flex items-center justify-between

                px-6 py-5

                border-b border-white/10
              "
            >
              <div
                className="
                  flex items-center gap-3
                "
              >
                <div
                  className="
                    w-12 h-12

                    rounded-2xl

                    bg-cyan-500/10

                    flex items-center justify-center

                    text-cyan-400
                    text-xl
                  "
                >
                  <FaBoxOpen />
                </div>

                <div>
                  <h2
                    className="
                      text-2xl

                      font-black

                      text-white
                    "
                  >
                    Product List
                  </h2>

                  <p className="text-gray-400 text-sm">
                    Total Products :
                    {" "}
                    {filteredProducts.length}
                  </p>
                </div>
              </div>
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead
                  className="
                    border-b border-white/10
                  "
                >
                  <tr
                    className="
                      text-left
                    "
                  >
                    <th
                      className="
                        px-6 py-4

                        text-sm

                        font-semibold

                        text-gray-400
                      "
                    >
                      Product
                    </th>

                    <th
                      className="
                        px-6 py-4

                        text-sm

                        font-semibold

                        text-gray-400
                      "
                    >
                      Price
                    </th>

                    <th
                      className="
                        px-6 py-4

                        text-sm

                        font-semibold

                        text-gray-400
                      "
                    >
                      Quantity
                    </th>

                    <th
                      className="
                        px-6 py-4

                        text-sm

                        font-semibold

                        text-gray-400
                      "
                    >
                      Status
                    </th>

                    <th
                      className="
                        px-6 py-4

                        text-sm

                        font-semibold

                        text-gray-400
                      "
                    >
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.length >
                  0 ? (
                    filteredProducts.map(
                      (p, index) => (
                        <tr
                          key={p._id}
                          className="
                            border-b border-white/5

                            hover:bg-white/[0.03]

                            transition-all duration-300
                          "
                        >
                          {/* NAME */}
                          <td
                            className="
                              px-6 py-5
                            "
                          >
                            <div
                              className="
                                flex items-center gap-4
                              "
                            >
                              <div
                                className="
                                  w-12 h-12

                                  rounded-2xl

                                  bg-emerald-500/10

                                  flex items-center justify-center

                                  text-emerald-400
                                "
                              >
                                <FaBoxOpen />
                              </div>

                              <div>
                                <h3
                                  className="
                                    text-white

                                    font-semibold
                                  "
                                >
                                  {p.name}
                                </h3>

                                <p
                                  className="
                                    text-xs

                                    text-gray-500
                                  "
                                >
                                  Product #
                                  {index + 1}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* PRICE */}
                          <td
                            className="
                              px-6 py-5
                            "
                          >
                            <span
                              className="
                                px-4 py-2

                                rounded-full

                                bg-green-500/10

                                text-green-400

                                font-bold
                              "
                            >
                              ₹{p.price}
                            </span>
                          </td>

                          {/* QUANTITY */}
                          <td
                            className="
                              px-6 py-5

                              text-white

                              font-semibold
                            "
                          >
                            {p.quantity}
                          </td>

                          {/* STATUS */}
                          <td
                            className="
                              px-6 py-5
                            "
                          >
                            {Number(
                              p.quantity
                            ) < 5 ? (
                              <span
                                className="
                                  px-4 py-2

                                  rounded-full

                                  bg-red-500/10

                                  text-red-400

                                  text-sm

                                  font-semibold
                                "
                              >
                                Low Stock
                              </span>
                            ) : (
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
                                In Stock
                              </span>
                            )}
                          </td>

                          {/* ACTION */}
                          <td
                            className="
                              px-6 py-5
                            "
                          >
                            <button
                              onClick={() =>
                                deleteProduct(
                                  p._id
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
                          </td>
                        </tr>
                      )
                    )
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="
                          py-16

                          text-center

                          text-gray-400
                        "
                      >
                        No Products Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;