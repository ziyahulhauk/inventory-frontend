import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaShoppingCart,
  FaTrash,
  FaPlus,
  FaSearch,
  FaUser,
  FaBoxOpen,
  FaRupeeSign,
  FaClipboardList,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Orders() {

  const [open, setOpen] = useState(window.innerWidth >= 1024);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    customerName: "",
    productName: "",
    quantity: "",
    total: "",
  });

  /* RESPONSIVE SIDEBAR */
  useEffect(() => {
    const handleResize = () => {
      setOpen(window.innerWidth >= 1024);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* FETCH */
  const fetchOrders = async () => {
    try {
      const res = await axios.get("https://inventory-backend-lw0w.onrender.com/api/orders");
      setOrders(res.data || []);
    } catch (err) {
      console.log("Fetch Error:", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  /* ADD ORDER */
  const addOrder = async (e) => {
    e.preventDefault();

    try {
      await axios.post("https://inventory-backend-lw0w.onrender.com/api/orders", {
        customerName: form.customerName,
        productName: form.productName,
        quantity: form.quantity,
        total: form.total,
      });

      setForm({
        customerName: "",
        productName: "",
        quantity: "",
        total: "",
      });

      fetchOrders();
    } catch (err) {
      console.log("Add Error:", err);
    }
  };

  /* DELETE */
  const deleteOrder = async (id) => {
    try {
      await axios.delete(`https://inventory-backend-lw0w.onrender.com/api/orders/${id}`);
      fetchOrders();
    } catch (err) {
      console.log("Delete Error:", err);
    }
  };

  /* SEARCH */
  const filteredOrders = orders.filter((o) =>
    o.customerName?.toLowerCase().includes(search.toLowerCase()) ||
    o.items?.[0]?.name?.toLowerCase().includes(search.toLowerCase())
  );

  /* TOTAL */
  const totalRevenue = orders.reduce(
    (acc, item) => acc + Number(item.totalAmount || 0),
    0
  );

  /* LOADING */
  if (loading) {
    return (
      <div className="relative flex items-center justify-center h-screen bg-[#020617]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(6,182,212,0.15),transparent_30%),linear-gradient(to_bottom,_#020617,_#07111d,_#111827)]"></div>

        <div className="relative text-center text-white">
          <div className="w-20 h-20 border-4 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin mx-auto"></div>
          <h2 className="mt-6 text-xl font-bold tracking-widest">LOADING ORDERS</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#020617] overflow-hidden">

      {/* BACKGROUND EFFECTS */}
      <div className="fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.12),transparent_30%),radial-gradient(circle_at_top_right,_rgba(6,182,212,0.12),transparent_30%),linear-gradient(to_bottom,_#020617,_#07111d,_#111827)]"></div>
      </div>

      <Sidebar open={open} setOpen={setOpen} />

      <div className={`relative z-10 transition-all ${open ? "lg:ml-72" : "lg:ml-24"}`}>

        <Navbar setOpen={setOpen} />

        <div className="p-6">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-8">

            <div>
              <h1 className="text-5xl font-black text-white">Orders</h1>
              <p className="text-gray-400 mt-2">Manage customer orders</p>
            </div>

            <div className="relative w-[300px]">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />
              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-12 pl-12 pr-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none"
              />
            </div>

          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-6 mb-8">

            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
              <FaClipboardList className="text-cyan-400 text-2xl" />
              <p className="text-gray-400 mt-3">Total Orders</p>
              <h2 className="text-3xl font-bold text-white">{orders.length}</h2>
            </div>

            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
              <FaRupeeSign className="text-emerald-400 text-2xl" />
              <p className="text-gray-400 mt-3">Revenue</p>
              <h2 className="text-3xl font-bold text-emerald-400">₹{totalRevenue}</h2>
            </div>

          </div>

          {/* FORM */}
          <form onSubmit={addOrder} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">

            <input className="input" placeholder="Customer"
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            />

            <input className="input" placeholder="Product"
              value={form.productName}
              onChange={(e) => setForm({ ...form, productName: e.target.value })}
            />

            <input className="input" placeholder="Qty"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            />

            <input className="input" placeholder="Total"
              value={form.total}
              onChange={(e) => setForm({ ...form, total: e.target.value })}
            />

            <button className="col-span-1 md:col-span-4 h-12 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold">
              Add Order
            </button>

          </form>

          {/* TABLE */}
          <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">

            <table className="w-full text-white">

              <thead className="bg-white/5">
                <tr>
                  <th className="p-4 text-left">Customer</th>
                  <th className="p-4 text-left">Product</th>
                  <th className="p-4 text-left">Qty</th>
                  <th className="p-4 text-left">Total</th>
                  <th className="p-4 text-left">Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredOrders.map((o) => (
                  <tr key={o._id} className="border-t border-white/10">

                    <td className="p-4">{o.customerName}</td>
                    <td className="p-4">{o.items?.[0]?.name || o.productName}</td>
                    <td className="p-4">{o.items?.[0]?.quantity || o.quantity}</td>
                    <td className="p-4 text-emerald-400">₹{o.totalAmount || o.total}</td>

                    <td className="p-4">
                      <button onClick={() => deleteOrder(o._id)} className="text-red-400">
                        <FaTrash />
                      </button>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>
      </div>

      {/* input style */}
      <style>{`
        .input{
          height:48px;
          border-radius:16px;
          padding:0 16px;
          background:rgba(255,255,255,0.05);
          border:1px solid rgba(255,255,255,0.1);
          color:white;
          outline:none;
        }
      `}</style>

    </div>
  );
}

export default Orders;