import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import VerifierDashboard from "./pages/VerifierDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import VerificationPage from "./pages/VerificationPage";
import LoginSuccess from "./pages/LoginSuccess";
import Navbar from "./components/Navbar";
import { useAuth } from "./context/useAuth";

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();
  const token = localStorage.getItem("token");

  if (loading) return <div className="h-screen flex justify-center items-center">Loading...</div>;
  if (!token || !user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/login" />; 
  return children;
};

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login-success" element={<LoginSuccess />} />
        
        <Route path="/dashboard/student" element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/dashboard/verifier" element={
          <ProtectedRoute role="verifier" >
            <VerifierDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/dashboard/admin" element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/verify/:id" element={<VerificationPage />} />
      </Routes>
    </BrowserRouter>
  );
}


