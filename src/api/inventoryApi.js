import axios from "axios";

const API = "https://inventory-backend-lw0w.onrender.com/api/inventory";

/* ================= GET ================= */
export const getProducts = async () => {
  const res = await axios.get(API);
  return res.data;
};

/* ================= CREATE ================= */
export const createProduct = async (data) => {
  const res = await axios.post(API, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

/* ================= UPDATE ================= */
export const updateProduct = async (id, data) => {
  const res = await axios.put(`${API}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

/* ================= DELETE ================= */
export const deleteProduct = async (id) => {
  const res = await axios.delete(`${API}/${id}`);
  return res.data;
};