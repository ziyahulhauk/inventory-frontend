import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaExclamationTriangle,
  FaBoxes,
  FaTimes,
} from "react-icons/fa";

function InventoryPage() {
  const [open, setOpen] = useState(window.innerWidth >= 1024);

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    image: null,
  });

  const API = "https://inventory-backend-lw0w.onrender.com/api/inventory";

  /* SIDEBAR */
  useEffect(() => {
    const handleResize = () =>
      setOpen(window.innerWidth >= 1024);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* FETCH */
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setProducts(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const openAdd = () => {
    setForm({ name: "", category: "", price: "", quantity: "", image: null });
    setEditMode(false);
    setSelectedId(null);
    setShowModal(true);
  };

  const openEdit = (item) => {
    setForm({
      name: item.name,
      category: item.category,
      price: item.price,
      quantity: item.quantity,
      image: null,
    });
    setSelectedId(item._id);
    setEditMode(true);
    setShowModal(true);
  };

  const handleSave = async () => {
    const formData = new FormData();

    Object.keys(form).forEach((key) => {
      if (form[key]) formData.append(key, form[key]);
    });

    if (editMode) {
      await axios.put(`${API}/${selectedId}`, formData);
    } else {
      await axios.post(API, formData);
    }

    setShowModal(false);
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchProducts();
  };

  const filtered = products.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#020617]">
        <div className="w-20 h-20 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white relative overflow-hidden">

      {/* GLOW */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] bg-emerald-500/10 blur-[140px] top-0 left-0" />
        <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] bottom-0 right-0" />
      </div>

      <Sidebar open={open} setOpen={setOpen} />

      <div className={`relative z-10 transition-all duration-500 ${open ? "lg:ml-72" : "lg:ml-24"}`}>
        <Navbar setOpen={setOpen} />

        <div className="p-6">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-5xl font-black flex items-center gap-3">
                <FaBoxes className="text-emerald-400" />
                Inventory
              </h1>
              <p className="text-gray-400">Manage stock like a pro</p>
            </div>

            <button
              onClick={openAdd}
              className="px-5 py-3 rounded-2xl font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 hover:scale-105 transition"
            >
              <FaPlus className="inline mr-2" />
              Add Product
            </button>
          </div>

          {/* SEARCH */}
          <div className="flex items-center gap-3 mb-6 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-xl">
            <FaSearch className="text-emerald-400" />
            <input
              className="bg-transparent w-full outline-none"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* TABLE */}
          <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-2xl">
            <table className="w-full">

              <thead className="border-b border-white/10 text-gray-400">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Qty</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((p) => (
                  <tr key={p._id} className="border-b border-white/5 hover:bg-white/5">

                    <td className="p-4 font-semibold">{p.name}</td>
                    <td className="p-4 text-gray-300">{p.category}</td>
                    <td className="p-4 text-emerald-400 font-bold">₹{p.price}</td>

                    <td className="p-4">
                      <span className={p.quantity < 5 ? "text-red-400 font-bold" : ""}>
                        {p.quantity}
                      </span>
                    </td>

                    <td className="p-4">
                      {p.quantity < 5 ? (
                        <span className="text-red-400 flex items-center gap-2">
                          <FaExclamationTriangle /> Low Stock
                        </span>
                      ) : (
                        <span className="text-emerald-400">In Stock</span>
                      )}
                    </td>

                    {/* ACTION BUTTONS */}
                    <td className="p-4 flex gap-3">

                      <button
                        onClick={() => openEdit(p)}
                        className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-white transition"
                      >
                        <FaEdit />
                      </button>

                      <button
                        onClick={() => handleDelete(p._id)}
                        className="p-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"
                      >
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

      {/* MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setShowModal(false)}
        >

          <div
            className="w-[420px] bg-white/5 backdrop-blur-2xl p-6 rounded-3xl border border-white/10 relative"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              <FaTimes />
            </button>

            <h2 className="text-2xl font-bold mb-4">
              {editMode ? "Edit Product" : "Add Product"}
            </h2>

            {/* INPUTS */}
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full p-3 mb-3 bg-white/5 rounded-xl"
            />

            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Category"
              className="w-full p-3 mb-3 bg-white/5 rounded-xl"
            />

            {/* NUMBER ONLY */}
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              placeholder="Price"
              className="w-full p-3 mb-3 bg-white/5 rounded-xl"
            />

            <input
              name="quantity"
              type="number"
              value={form.quantity}
              onChange={handleChange}
              placeholder="Quantity"
              className="w-full p-3 mb-3 bg-white/5 rounded-xl"
            />

            <input type="file" onChange={handleFile} className="mb-4" />

            <button
              onClick={handleSave}
              className="w-full py-3 rounded-2xl font-bold bg-gradient-to-r from-emerald-500 to-cyan-500"
            >
              Save
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default InventoryPage;