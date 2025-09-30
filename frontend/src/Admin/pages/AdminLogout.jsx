import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // clear user session
    localStorage.removeItem("authToken");
    navigate("/dashboard");
  }, [navigate]);

  return (
    <div className="ml-64 p-6 min-h-screen bg-gray-100 flex items-center justify-center">
      <p className="text-lg text-gray-700">Logging out...</p>
    </div>
  );
};

export default AdminLogout;
