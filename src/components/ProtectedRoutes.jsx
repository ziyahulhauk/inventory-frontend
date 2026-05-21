import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function ProtectedRoute({ children, role }) {

  const token = localStorage.getItem("token");

  const user = JSON.parse(localStorage.getItem("user"));

  // ❌ No token
  if (!token) {
    return <Navigate to="/login" />;
  }

  try {

    const decoded = jwtDecode(token);

    // ❌ token expired
    if (decoded.exp * 1000 < Date.now()) {
      localStorage.clear();
      return <Navigate to="/login" />;
    }

    // ❌ role check
    if (role && user?.role !== role) {
      return <Navigate to="/unauthorized" />;
    }

    return children;

  } catch (error) {
    localStorage.clear();
    return <Navigate to="/login" />;
  }
}

export default ProtectedRoute;