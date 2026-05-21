import axios from "axios";

const API_URL = "https://inventory-backend-lw0w.onrender.com/api/categories";


// ✅ Get all categories
export const getCategories = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    console.error("Get Categories Error:", err);
    throw err;
  }
};


// ✅ Get single category
export const getCategoryById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
  } catch (err) {
    console.error("Get Category Error:", err);
    throw err;
  }
};


// ✅ Create category
export const createCategory = async (data) => {
  try {
    const res = await axios.post(API_URL, data);
    return res.data;
  } catch (err) {
    console.error("Create Category Error:", err);
    throw err;
  }
};


// ✅ Update category
export const updateCategory = async (id, data) => {
  try {
    const res = await axios.put(`${API_URL}/${id}`, data);
    return res.data;
  } catch (err) {
    console.error("Update Category Error:", err);
    throw err;
  }
};


// ✅ Delete category
export const deleteCategory = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
  } catch (err) {
    console.error("Delete Category Error:", err);
    throw err;
  }
};