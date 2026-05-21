import axios from "axios";

const API =
  "https://inventory-backend-lw0w.onrender.com/api/users";

export const getUsers =
  () => axios.get(API);

export const deleteUser =
  (id) =>
    axios.delete(
      `${API}/${id}`
    );

export const updateRole =
  (id, role) =>
    axios.put(
      `${API}/${id}`,
      { role }
    );