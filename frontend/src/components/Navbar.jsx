import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <span className="text-2xl font-extrabold text-blue-600">CredCheck</span>

      <div className="flex items-center space-x-6">
        {user ? (
          <>
            <span className="text-gray-600">Hello, <b>{user.name}</b></span>
            <div className="space-x-4">
                {user.role === 'student' && <Link to="/dashboard/student" className="hover:text-blue-600">Dashboard</Link>}
                {user.role === 'verifier' && <Link to="/dashboard/verifier" className="hover:text-blue-600">Verify</Link>}
                {user.role === 'admin' && <Link to="/dashboard/admin" className="hover:text-blue-600">Admin</Link>}
            </div>
            <button onClick={handleLogout} className="text-red-500 font-semibold hover:underline">Logout</button>
          </>
        ) : (
          <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg">Login</Link>
        )}
      </div>
    </nav>
  );
}
