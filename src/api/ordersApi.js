import axios from "axios";

const API_URL = "https://inventory-backend-lw0w.onrender.com/api/orders";


// ✅ Get all orders
export const getOrders = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    console.error("Get Orders Error:", err);
    throw err;
  }
};


// ✅ Create order
export const createOrder = async (data) => {
  try {
    const res = await axios.post(API_URL, data);
    return res.data;
  } catch (err) {
    console.error("Create Order Error:", err);
    throw err;
  }
};


// ✅ Delete order
export const deleteOrder = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
  } catch (err) {
    console.error("Delete Order Error:", err);
    throw err;
  }
};


// ✅ Get single order (optional)
export const getOrderById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
  } catch (err) {
    console.error("Get Order Error:", err);
    throw err;
  }
};