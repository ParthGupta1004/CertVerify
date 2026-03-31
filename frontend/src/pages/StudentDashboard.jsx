import { useEffect, useState } from "react";
import api from "../api/axios";
import UploadForm from "../components/UploadForm";

export default function StudentDashboard() {
  const [certs, setCerts] = useState([]);

  const fetchCerts = async () => {
    try {
        const res = await api.get("/certificates/my");
        setCerts(res.data);
    } catch (err) {
        console.error("Failed to fetch certs", err);
    }
  };

  useEffect(() => {
    api.get("/certificates/my")
      .then((res) => {
        setCerts(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch certs", err);
      });
  }, []);

  return (
    <div className="p-6 grid md:grid-cols-2 gap-6">
      <UploadForm refresh={fetchCerts} />

      <div className="space-y-4">
        {certs.map((cert) => (
          <div key={cert._id} className="card">
            <h3 className="font-bold">{cert.title}</h3>
            <p>{cert.organization}</p>
            <p className="text-sm italic mb-4">Status: {cert.status}</p>

            <a 
              href={cert.fileUrl?.startsWith("http") ? cert.fileUrl : `http://10.0.97.182:5000${cert.fileUrl}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-semibold transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
              </svg>
              View My Upload
            </a>

             {cert.status === 'approved' && (
              <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col items-center gap-4">
                {cert.qrCodeUrl && (
                  <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 group relative">
                    <img src={cert.qrCodeUrl} alt="QR Code" className="w-32 h-32" />
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none"></div>
                  </div>
                )}
                <div className="flex flex-col w-full gap-2">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Official Verification</p>
                  <div className="flex gap-2">
                    <a 
                      href={cert.publicUrl} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 bg-blue-600 text-white text-center rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-md shadow-blue-100"
                    >
                      View Approved Credential
                    </a>
                    <button 
                      onClick={() => {
                        const copyText = cert.publicUrl;
                        if (navigator.clipboard && window.isSecureContext) {
                          navigator.clipboard.writeText(copyText).then(() => {
                            alert("Link copied to clipboard!");
                          });
                        } else {
                          // Fallback for insecure contexts (HTTP)
                          const textArea = document.createElement("textarea");
                          textArea.value = copyText;
                          document.body.appendChild(textArea);
                          textArea.select();
                          try {
                            document.execCommand('copy');
                            alert("Link copied to clipboard!");
                          } catch (err) {
                            console.error('Fallback copy failed', err);
                          }
                          document.body.removeChild(textArea);
                        }
                      }}
                      className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                      title="Copy public verification link"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
                      </svg>
                    </button>
                    {cert.qrCodeUrl && (
                      <button 
                        onClick={() => {
                          const link = document.createElement('a');
                          link.href = cert.qrCodeUrl;
                          link.download = `verify-${cert.title.replace(/\s+/g, '-').toLowerCase()}.png`;
                          link.click();
                        }}
                        className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                      >
                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                         </svg>
                         QR
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}
