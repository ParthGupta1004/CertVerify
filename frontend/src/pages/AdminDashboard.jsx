import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeMenu, setActiveMenu] = useState(null);

  const fetchDashboardData = async () => {
    try {
      const [usersRes, certificatesRes] = await Promise.all([
        api.get("/admin/users"),
        api.get("/admin/certificates"),
      ]);

      setUsers(usersRes.data);
      setCertificates(certificatesRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user? This action cannot be undone.")) return;
    try {
      await api.delete(`/admin/user/${id}`);
      fetchDashboardData();
    } catch (err) {
      console.error("Failed to delete user", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/certificate/${id}`);
      fetchDashboardData();
    } catch (err) {
      console.error("Failed to delete certificate", err);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="p-6">Loading admin dashboard...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>
        <p className="text-sm text-gray-500 mt-1">Manage users and remove certificates.</p>
      </div>

      <div className="card shadow-md bg-white rounded-lg border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-bold">Users</h3>
        </div>
        <div className="overflow-x-auto overflow-y-visible">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500 uppercase tracking-wide text-xs">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-6 text-center text-gray-500">No users found.</td>
                </tr>
              )}

              {users.map((user, index) => (
                <tr key={user._id}>
                  <td className="px-6 py-4 font-medium text-gray-900">{user.name}</td>
                  <td className="px-6 py-4 text-gray-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded uppercase">{user.role}</span>
                  </td>
                  <td className="px-6 py-4 text-right relative">
                    <div className="flex justify-end relative">
                      <button 
                        onClick={() => setActiveMenu(activeMenu === user._id ? null : user._id)}
                        className="text-gray-400 hover:text-gray-600 focus:outline-none text-2xl font-bold leading-none px-2"
                      >
                        ⋮
                      </button>
                      
                      {activeMenu === user._id && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setActiveMenu(null)}></div>
                          <div className={`absolute right-0 w-40 bg-white border border-gray-200 rounded-lg shadow-xl z-20 py-1 overflow-hidden ${
                            index === users.length - 1 && users.length > 1 ? 'bottom-full mb-2' : 'top-8'
                          }`}>
                            <button
                              onClick={() => {
                                handleDeleteUser(user._id);
                                setActiveMenu(null);
                              }}
                              className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-50 text-sm font-medium transition-colors"
                            >
                              Delete User
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-bold">Certificates</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500 uppercase tracking-wide text-xs">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Organization</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {certificates.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-6 text-center text-gray-500">No certificates found.</td>
                </tr>
              )}

              {certificates.map((cert) => (
                <tr key={cert._id}>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{cert.title}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Student: {cert.studentId?.name || "Unknown"}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{cert.organization}</td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded uppercase">{cert.status}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDelete(cert._id)}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
