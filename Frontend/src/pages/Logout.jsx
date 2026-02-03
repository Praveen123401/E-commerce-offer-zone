import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // 🔐 Clear auth data (example)
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Redirect to login after logout
    navigate("/login");
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-xl font-semibold">Logging you out...</p>
    </div>
  );
};

export default Logout;
