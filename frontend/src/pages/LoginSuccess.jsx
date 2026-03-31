import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/useAuth";

export default function LoginSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setUser } = useAuth();

  useEffect(() => {
    const token = searchParams.get("token");
    const role = searchParams.get("role");

    if (token && role) {
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      
      // Fetch user data to sync context
      api.get("/auth/me").then(res => {
          setUser(res.data);
          if (role === 'student') navigate("/dashboard/student");
          else if (role === 'verifier') navigate("/dashboard/verifier");
          else if (role === 'admin') navigate("/dashboard/admin");
      }).catch(() => navigate("/login"));
    } else {
      navigate("/login");
    }
  }, [searchParams, navigate, setUser]);

  return <div className="h-screen flex justify-center items-center text-2xl font-bold text-blue-600">Completing Login...</div>;
}
