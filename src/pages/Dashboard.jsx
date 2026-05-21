import { useEffect, useState } from "react";

import axios from "axios";

import {
  FaBoxes,
  FaRupeeSign,
  FaExclamationTriangle,
  FaShoppingCart,
  FaArrowUp,
  FaCube,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  const [open, setOpen] =
    useState(window.innerWidth >= 1024);

  const [products, setProducts] =
    useState([]);

  const [sales, setSales] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");
 const [orders, setOrders] = useState([]);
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

  /* FETCH DATA */
  useEffect(() => {
    const fetchData = async () => {
      try {
   const [
  inventoryRes,
  salesRes,
  ordersRes,
] = await Promise.all([
  axios.get(
    "https://inventory-backend-lw0w.onrender.com/api/inventory"
  ),

  axios.get(
    "https://inventory-backend-lw0w.onrender.com/api/sales"
  ),

  axios.get(
    "https://inventory-backend-lw0w.onrender.com/api/orders"
  ),
]);

setProducts(inventoryRes.data || []);

setSales(salesRes.data || []);

setOrders(ordersRes.data || []);
        setError("");
      } catch (err) {
        setError(
          "Failed to load dashboard data"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  /* STATS */
  const totalProducts =
    products.length;

  const lowStock =
    products.filter(
      (p) =>
        Number(
          p.quantity || 0
        ) < 5
    ).length;

const totalRevenue = sales.reduce(
  (acc, item) => acc + Number(item.total || 0),
  0
);

const totalOrders = orders.length;
const avgOrderValue =
  totalOrders > 0 ? totalRevenue / totalOrders : 0;

  /* LOADING */
  if (loading) {

return (
  <div
    className="
      relative
      min-h-screen
      overflow-x-hidden

      bg-white
      dark:bg-[#020617]

      text-black
      dark:text-white
    "
  >
    {/* MAIN BG */}
    <div className="fixed inset-0 overflow-hidden">
      {/* DARK GRADIENT */}
      <div
        className="
          absolute inset-0

          dark:bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.12),transparent_30%),radial-gradient(circle_at_top_right,_rgba(6,182,212,0.12),transparent_30%),linear-gradient(to_bottom,_#020617,_#07111d,_#111827)]
        "
      ></div>

      {/* GRID */}
      <div
        className="
          absolute inset-0
          opacity-[0.05]

          bg-[linear-gradient(rgba(0,0,0,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.08)_1px,transparent_1px)]

          dark:bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)]

          bg-[size:45px_45px]
        "
      ></div>
    </div>

    {/* SIDEBAR */}
    <Sidebar open={open} setOpen={setOpen} />

    {/* MAIN */}
    <div
      className={`
        relative z-10
        transition-all duration-500

        ${open ? "lg:ml-72" : "lg:ml-24"}

        ml-0
      `}
    >
      {/* NAVBAR */}
      <Navbar setOpen={setOpen} />

      {/* CONTENT */}
      <div className="p-4 sm:p-6 lg:p-8">

        {/* HEADER */}
        <div
          className="
            mb-10
            flex flex-col gap-4

            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >
          <div>
            <h1
              className="
                text-4xl sm:text-5xl xl:text-6xl
                font-black
                tracking-tight

                text-black
                dark:text-white
              "
            >
              Dashboard
            </h1>

            <p
              className="
                mt-3
                text-sm sm:text-base

                text-gray-600
                dark:text-gray-400
              "
            >
              Welcome back Admin 👋
            </p>
          </div>

          {/* STATUS */}
          <div
            className="
              flex items-center gap-3

              px-5 py-3
              rounded-2xl

              border border-black/10
              dark:border-white/10

              bg-black/5
              dark:bg-white/5

              backdrop-blur-xl
            "
          >
            <span
              className="
                w-3 h-3
                rounded-full
                bg-emerald-400
                animate-pulse
              "
            ></span>

            <span className="font-medium text-black dark:text-white">
              System Active
            </span>
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div
            className="
              mb-6
              rounded-3xl

              border border-red-500/20
              bg-red-500/10

              p-5
              text-red-400

              backdrop-blur-xl
            "
          >
            {error}
          </div>
        )}

        {/* STATS */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
            gap-6
          "
        >
          {/* CARD */}
          <div
            className="
              rounded-3xl

              border border-black/10
              dark:border-white/10

              bg-black/5
              dark:bg-white/5

              backdrop-blur-2xl
              p-6
            "
          >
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
              <FaBoxes />
            </div>

            <p
              className="
                mt-6 text-sm

                text-gray-600
                dark:text-gray-400
              "
            >
              Total Products
            </p>

            <h2
              className="
                mt-2
                text-4xl
                font-black

                text-black
                dark:text-white
              "
            >
              {totalProducts}
            </h2>
          </div>

          {/* CARD */}
          <div
            className="
              rounded-3xl

              border border-black/10
              dark:border-white/10

              bg-black/5
              dark:bg-white/5

              backdrop-blur-2xl
              p-6
            "
          >
            <div
              className="
                w-14 h-14
                rounded-2xl

                bg-green-500/10

                flex items-center justify-center

                text-green-400
                text-2xl
              "
            >
              <FaRupeeSign />
            </div>

            <p
              className="
                mt-6 text-sm

                text-gray-600
                dark:text-gray-400
              "
            >
              Total Revenue
            </p>

            <h2
              className="
                mt-2
                text-4xl
                font-black
                text-green-400
              "
            >
              ₹{totalRevenue}
            </h2>
          </div>

          {/* CARD */}
          <div
            className="
              rounded-3xl

              border border-black/10
              dark:border-white/10

              bg-black/5
              dark:bg-white/5

              backdrop-blur-2xl
              p-6
            "
          >
            <div
              className="
                w-14 h-14
                rounded-2xl

                bg-red-500/10

                flex items-center justify-center

                text-red-400
                text-2xl
              "
            >
              <FaExclamationTriangle />
            </div>

            <p
              className="
                mt-6 text-sm

                text-gray-600
                dark:text-gray-400
              "
            >
              Low Stock
            </p>

            <h2
              className="
                mt-2
                text-4xl
                font-black
                text-red-400
              "
            >
              {lowStock}
            </h2>
          </div>

          {/* CARD */}
          <div
            className="
              rounded-3xl

              border border-black/10
              dark:border-white/10

              bg-black/5
              dark:bg-white/5

              backdrop-blur-2xl
              p-6
            "
          >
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
              <FaShoppingCart />
            </div>

            <p
              className="
                mt-6 text-sm

                text-gray-600
                dark:text-gray-400
              "
            >
              Orders
            </p>

            <h2
              className="
                mt-2
                text-4xl
                font-black
                text-cyan-400
              "
            >
              {totalOrders}
            </h2>
          </div>
        </div>
      </div>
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
      {/* MAIN BG */}
      <div className="fixed inset-0 overflow-hidden">
        {/* GRADIENT */}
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
              mb-10

              flex flex-col gap-4

              lg:flex-row
              lg:items-center
              lg:justify-between
            "
          >
            <div>
              <h1
                className="
                  text-4xl sm:text-5xl xl:text-6xl

                  font-black

                  tracking-tight

                  text-white
                "
              >
                Dashboard
              </h1>

              <p
                className="
                  mt-3

                  text-gray-400

                  text-sm sm:text-base
                "
              >
                Welcome back Admin 👋
              </p>
            </div>

            {/* LIVE STATUS */}
            <div
              className="
                flex items-center gap-3

                px-5 py-3

                rounded-2xl

                border border-white/10

                bg-white/5
                backdrop-blur-xl
              "
            >
              <span
                className="
                  w-3 h-3

                  rounded-full

                  bg-emerald-400

                  animate-pulse
                "
              ></span>

              <span className="text-white font-medium">
                System Active
              </span>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <div
              className="
                mb-6

                rounded-3xl

                border border-red-500/20

                bg-red-500/10

                p-5

                text-red-400

                backdrop-blur-xl
              "
            >
              {error}
            </div>
          )}

          {/* STATS */}
          <div
            className="
              grid

              grid-cols-1
              sm:grid-cols-2
              xl:grid-cols-4

              gap-6
            "
          >
            {/* CARD */}
            <div
              className="
                group
                relative

                overflow-hidden

                rounded-3xl

                border border-white/10

                bg-white/5

                backdrop-blur-2xl

                p-6

                hover:scale-[1.02]

                hover:border-emerald-400/30

                hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]

                transition-all duration-500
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

              {/* ICON */}
              <div
                className="
                  relative

                  w-14 h-14

                  rounded-2xl

                  bg-emerald-500/10

                  flex items-center justify-center

                  text-emerald-400
                  text-2xl

                  group-hover:scale-110

                  transition-all duration-500
                "
              >
                <FaBoxes />
              </div>

              <p
                className="
                  mt-6

                  text-gray-400

                  text-sm
                "
              >
                Total Products
              </p>

              <h2
                className="
                  mt-2

                  text-4xl

                  font-black

                  text-white
                "
              >
                {totalProducts}
              </h2>

              <div
                className="
                  mt-4

                  flex items-center gap-2

                  text-emerald-400
                  text-sm
                "
              >
                <FaArrowUp />

                <span>Inventory Growing</span>
              </div>
            </div>

            {/* CARD */}
            <div
              className="
                group
                relative

                overflow-hidden

                rounded-3xl

                border border-white/10

                bg-white/5

                backdrop-blur-2xl

                p-6

                hover:scale-[1.02]

                hover:border-green-400/30

                hover:shadow-[0_0_40px_rgba(34,197,94,0.15)]

                transition-all duration-500
              "
            >
              <div
                className="
                  absolute top-0 right-0

                  w-40 h-40

                  rounded-full

                  bg-green-500/10

                  blur-3xl
                "
              ></div>

              <div
                className="
                  relative

                  w-14 h-14

                  rounded-2xl

                  bg-green-500/10

                  flex items-center justify-center

                  text-green-400
                  text-2xl

                  group-hover:scale-110

                  transition-all duration-500
                "
              >
                <FaRupeeSign />
              </div>

              <p
                className="
                  mt-6

                  text-gray-400

                  text-sm
                "
              >
                Total Revenue
              </p>

              <h2
                className="
                  mt-2

                  text-4xl

                  font-black

                  text-green-400
                "
              >
                ₹{totalRevenue}
              </h2>

              <div
                className="
                  mt-4

                  flex items-center gap-2

                  text-green-400
                  text-sm
                "
              >
                <FaArrowUp />

                <span>Sales Increased</span>
              </div>
            </div>

            {/* CARD */}
            <div
              className="
                group
                relative

                overflow-hidden

                rounded-3xl

                border border-white/10

                bg-white/5

                backdrop-blur-2xl

                p-6

                hover:scale-[1.02]

                hover:border-red-400/30

                hover:shadow-[0_0_40px_rgba(239,68,68,0.15)]

                transition-all duration-500
              "
            >
              <div
                className="
                  absolute top-0 right-0

                  w-40 h-40

                  rounded-full

                  bg-red-500/10

                  blur-3xl
                "
              ></div>

              <div
                className="
                  relative

                  w-14 h-14

                  rounded-2xl

                  bg-red-500/10

                  flex items-center justify-center

                  text-red-400
                  text-2xl

                  group-hover:scale-110

                  transition-all duration-500
                "
              >
                <FaExclamationTriangle />
              </div>

              <p
                className="
                  mt-6

                  text-gray-400

                  text-sm
                "
              >
                Low Stock
              </p>

              <h2
                className="
                  mt-2

                  text-4xl

                  font-black

                  text-red-400
                "
              >
                {lowStock}
              </h2>

              <div
                className="
                  mt-4

                  flex items-center gap-2

                  text-red-400
                  text-sm
                "
              >
                <FaCube />

                <span>Need Restock</span>
              </div>
            </div>

            {/* CARD */}
            <div
              className="
                group
                relative

                overflow-hidden

                rounded-3xl

                border border-white/10

                bg-white/5

                backdrop-blur-2xl

                p-6

                hover:scale-[1.02]

                hover:border-cyan-400/30

                hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]

                transition-all duration-500
              "
            >
              <div
                className="
                  absolute top-0 right-0

                  w-40 h-40

                  rounded-full

                  bg-cyan-500/10

                  blur-3xl
                "
              ></div>

              <div
                className="
                  relative

                  w-14 h-14

                  rounded-2xl

                  bg-cyan-500/10

                  flex items-center justify-center

                  text-cyan-400
                  text-2xl

                  group-hover:scale-110

                  transition-all duration-500
                "
              >
                <FaShoppingCart />
              </div>

              <p
                className="
                  mt-6

                  text-gray-400

                  text-sm
                "
              >
                Orders
              </p>

              <h2
                className="
                  mt-2

                  text-4xl

                  font-black

                  text-cyan-400
                "
              >
                {totalOrders}
              </h2>

              <div
                className="
                  mt-4

                  flex items-center gap-2

                  text-cyan-400
                  text-sm
                "
              >
                <FaArrowUp />

                <span>Orders Active</span>
              </div>
            </div>
          </div>

          {/* TABLES */}
          <div
            className="
              mt-8

              grid

              grid-cols-1
              xl:grid-cols-2

              gap-6
            "
          >
            {/* PRODUCTS */}
            <div
              className="
                relative

                overflow-hidden

                rounded-3xl

                border border-white/10

                bg-white/5

                backdrop-blur-2xl

                p-6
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

                  flex items-center justify-between

                  mb-6
                "
              >
                <h3
                  className="
                    text-2xl

                    font-black

                    text-white
                  "
                >
                  Recent Products
                </h3>
              </div>

              <div className="space-y-4">
                {products
                  .slice(0, 5)
                  .map((p, i) => (
                    <div
                      key={i}
                      className="
                        flex items-center justify-between

                        rounded-2xl

                        border border-white/5

                        bg-white/[0.03]

                        px-4 py-4

                        hover:bg-white/[0.05]

                        transition-all duration-300
                      "
                    >
                      <div>
                        <h4
                          className="
                            text-white

                            font-medium
                          "
                        >
                          {p.name ||
                            "No Name"}
                        </h4>

                        <p
                          className="
                            mt-1

                            text-xs

                            text-gray-500
                          "
                        >
                          Inventory Item
                        </p>
                      </div>

                      <span
                        className="
                          px-4 py-1.5

                          rounded-full

                          bg-emerald-500/10

                          text-emerald-400

                          text-sm
                          font-bold
                        "
                      >
                        {p.quantity}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            {/* SALES */}
            <div
              className="
                relative

                overflow-hidden

                rounded-3xl

                border border-white/10

                bg-white/5

                backdrop-blur-2xl

                p-6
              "
            >
              {/* GLOW */}
              <div
                className="
                  absolute top-0 right-0

                  w-40 h-40

                  rounded-full

                  bg-cyan-500/10

                  blur-3xl
                "
              ></div>

              <div
                className="
                  relative

                  flex items-center justify-between

                  mb-6
                "
              >
                <h3
                  className="
                    text-2xl

                    font-black

                    text-white
                  "
                >
                  Recent Sales
                </h3>
              </div>

              <div className="space-y-4">
                {sales
                  .slice(0, 5)
                  .map((s, i) => (
                    <div
                      key={i}
                      className="
                        flex items-center justify-between

                        rounded-2xl

                        border border-white/5

                        bg-white/[0.03]

                        px-4 py-4

                        hover:bg-white/[0.05]

                        transition-all duration-300
                      "
                    >
                      <div>
                        <h4
                          className="
                            text-white

                            font-medium
                          "
                        >
                          Order #
                          {s._id?.slice(-4)}
                        </h4>

                        <p
                          className="
                            mt-1

                            text-xs

                            text-gray-500
                          "
                        >
                          Recent Transaction
                        </p>
                      </div>

                      <span
                        className="
                          px-4 py-1.5

                          rounded-full

                          bg-green-500/10

                          text-green-400

                          text-sm
                          font-bold
                        "
                      >
                        ₹{s.total}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;