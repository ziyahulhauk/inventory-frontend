import axios from "axios";

const API_URL = "https://inventory-backend-lw0w.onrender.com/api/sales";


// ================= GET ALL SALES =================
export const getSales = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    console.error("Get Sales Error:", err);
    throw err;
  }
};


// ================= CREATE SALE =================
export const createSale = async (data) => {
  try {
    const res = await axios.post(API_URL, data);
    return res.data;
  } catch (err) {
    console.error("Create Sale Error:", err);
    throw err;
  }
};


// ================= DELETE SALE =================
export const deleteSale = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
  } catch (err) {
    console.error("Delete Sale Error:", err);
    throw err;
  }
};


// ================= GET SINGLE SALE (optional) =================
export const getSaleById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
  } catch (err) {
    console.error("Get Sale Error:", err);
    throw err;
  }
};