// src/api/authApi.js

import axios from "axios";

const API =
  "https://inventory-backend-lw0w.onrender.com/api/auth";


// LOGIN

export const loginUser =
  async (formData) => {

    const res = await axios.post(
      `${API}/login`,
      formData
    );

    return res.data;
  };


// REGISTER

export const registerUser =
  async (formData) => {

    const res = await axios.post(
      `${API}/register`,
      formData
    );

    return res.data;
  };