import { useState, useEffect } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import {
  FaRupeeSign,
  FaShoppingCart,
  FaPlus,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function SalesPage() {
  const [open, setOpen] = useState(window.innerWidth >= 1024);
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    customerName: "",
    productName: "",
    quantity: "",
    total: "",
  });

  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const API = "https://inventory-backend-lw0w.onrender.com/api/sales";

  /* RESPONSIVE SIDEBAR */
  useEffect(() => {
    const handleResize = () => setOpen(window.innerWidth >= 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* FETCH */
  const fetchSales = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSales(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  const resetForm = () => {
    setForm({
      customerName: "",
      productName: "",
      quantity: "",
      total: "",
    });
    setEditMode(false);
    setSelectedId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      quantity: Number(form.quantity),
      total: Number(form.total),
    };

    if (editMode) {
      await axios.put(`${API}/${selectedId}`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } else {
      await axios.post(API, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }

    resetForm();
    fetchSales();
  };

  const openEdit = (sale) => {
    setForm({
      customerName: sale.customerName,
      productName: sale.productName,
      quantity: sale.quantity,
      total: sale.total,
    });
    setSelectedId(sale._id);
    setEditMode(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this sale?")) return;

    await axios.delete(`${API}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchSales();
  };

  const totalRevenue = sales.reduce(
    (acc, item) => acc + Number(item.total || 0),
    0
  );

  const totalSales = sales.length;

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#020617]">
        <div className="w-20 h-20 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] bg-emerald-500/10 blur-[150px] top-0 left-0" />
        <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] bottom-0 right-0" />
      </div>

      <Sidebar open={open} setOpen={setOpen} />

      <div className={`relative z-10 transition-all duration-500 ${open ? "lg:ml-72" : "lg:ml-24"}`}>
        <Navbar setOpen={setOpen} />

        <div className="p-6">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-5xl font-black flex items-center gap-3">
                <FaShoppingCart className="text-emerald-400" />
                Sales
              </h1>
              <p className="text-gray-400">Track revenue & transactions</p>
            </div>

            <div className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl flex items-center gap-2">
              <FaShoppingCart className="text-emerald-400" />
              <span>{totalSales} Orders</span>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">

            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
              <p className="text-gray-400">Total Sales</p>
              <h2 className="text-3xl font-black mt-2">{totalSales}</h2>
            </div>

            <div className="p-6 rounded-3xl bg-white/5 border border-emerald-500/20 backdrop-blur-xl">
              <p className="text-gray-400">Revenue</p>
              <h2 className="text-3xl font-black mt-2 text-emerald-400 flex items-center gap-1">
                <FaRupeeSign />
                {totalRevenue}
              </h2>
            </div>

          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-4 gap-4 mb-10 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl"
          >
            {["customerName", "productName", "quantity", "total"].map((key) => (
              <input
                key={key}
                type={key === "quantity" || key === "total" ? "number" : "text"}
                placeholder={key}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="p-3 rounded-xl bg-black/30 border border-white/10 outline-none"
              />
            ))}

            <button
              type="submit"
              className="md:col-span-4 py-3 rounded-2xl font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 hover:scale-105 transition"
            >
              <FaPlus className="inline mr-2" />
              {editMode ? "Update Sale" : "Create Sale"}
            </button>
          </form>

          {/* LIST */}
          <div className="space-y-4">

            {sales.map((sale) => (
              <div
                key={sale._id}
                className="flex justify-between items-center p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition backdrop-blur-xl"
              >

                <div>
                  <h2 className="text-xl font-bold">{sale.customerName}</h2>
                  <p className="text-gray-400 text-sm">
                    {sale.productName} • Qty {sale.quantity}
                  </p>
                </div>

                <div className="flex items-center gap-5">

                  <div className="text-emerald-400 font-bold flex items-center gap-1">
                    <FaRupeeSign />
                    {sale.total}
                  </div>

                  {/* EDIT */}
                  <button
                    onClick={() => openEdit(sale)}
                    className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-white transition"
                  >
                    <FaEdit />
                  </button>

                  {/* DELETE */}
                  <button
                    onClick={() => handleDelete(sale._id)}
                    className="p-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"
                  >
                    <FaTrash />
                  </button>

                </div>

              </div>
            ))}

          </div>

        </div>
      </div>
    </div>
  );
}

export default SalesPage;