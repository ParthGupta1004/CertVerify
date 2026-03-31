import { useEffect, useState } from "react";
import api from "../api/axios";

export default function VerifierDashboard() {
  const [certs, setCerts] = useState([]);

  const fetchCerts = async () => {
    try {
        const res = await api.get("/verifier/pending");
        setCerts(res.data);
    } catch (err) {
        console.error("Failed to fetch pending certs", err);
    }
  };

  const handleAction = async (id, status) => {
    try {
        await api.put(`/verifier/approve/${id}`, { status });
        fetchCerts();
    } catch (err) {
        console.error("Action failed", err);
    }
  };

  useEffect(() => {
    api.get("/verifier/pending")
      .then((res) => {
        setCerts(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch pending certs", err);
      });
  }, []);

  return (
    <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Pending Verifications</h2>
      {certs.map((cert) => (
        <div key={cert._id} className="card flex justify-between items-center mb-4">
          <div>
            <h3 className="font-bold">{cert.title}</h3>
            <p>{cert.organization}</p>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href={cert.fileUrl?.startsWith("http") ? cert.fileUrl : `http://10.0.97.182:5000${cert.fileUrl}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors"
            >
              View Document
            </a>

            <div className="flex gap-2">
              <button 
                onClick={() => handleAction(cert._id, "approved")} 
                className="bg-green-600 text-white px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-green-700 transition-all shadow-md shadow-green-100"
              >
                  Approve
              </button>

              <button 
                onClick={() => handleAction(cert._id, "rejected")} 
                className="bg-red-50 text-red-600 px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-red-100 transition-colors border border-red-100"
              >
                  Reject
              </button>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
}
