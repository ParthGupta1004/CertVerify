import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function VerificationPage() {
  const { id } = useParams();
  const [cert, setCert] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/certificates/verify/${id}`)
      .then((res) => {
        setCert(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Certificate Not Found");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center">
        <div className="bg-red-50 text-red-700 p-8 rounded-2xl shadow-sm border border-red-200 inline-block max-w-md">
          <h2 className="text-3xl font-bold mb-3">Verification Failed</h2>
          <p className="mb-6 text-gray-600">
            This verification link is invalid or the record has been removed from our secure database.
          </p>
          <button
            onClick={() => window.location.href = "/"}
            className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case "approved":
        return <span className="px-5 py-2 bg-green-50 text-green-700 text-sm font-bold rounded-xl border border-green-200 uppercase tracking-widest shadow-sm">Officially Approved</span>;
      case "pending":
        return <span className="px-5 py-2 bg-yellow-50 text-yellow-700 text-sm font-bold rounded-xl border border-yellow-200 uppercase tracking-widest shadow-sm">Pending Verification</span>;
      case "rejected":
        return <span className="px-5 py-2 bg-red-50 text-red-700 text-sm font-bold rounded-xl border border-red-200 uppercase tracking-widest shadow-sm">Verification Rejected</span>;
      default:
        return null;
    }
  };

  const isImage = cert.fileUrl?.match(/\.(jpeg|jpg|gif|png|webp)$/i) != null;
  const verifierLabel = cert.status === "approved" ? cert.verifierId?.name || "Verified Official" : "Awaiting Review";
  const issuedOn = new Date(cert.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white shadow-2xl rounded-3xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">
          
          {/* Left Side: Document Preview */}
          <div className="md:w-1/2 p-8 md:p-12 bg-gray-50 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col items-center justify-center">
            <div className="w-full max-w-sm mb-8">
              {isImage ? (
                <div className="relative group">
                  <img
                    src={cert.fileUrl}
                    alt="Certificate"
                    className="w-full h-auto rounded-2xl shadow-2xl border border-white transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-black/5 pointer-events-none"></div>
                </div>
              ) : (
                <div className="w-full aspect-[3/4] bg-white rounded-2xl flex flex-col items-center justify-center border border-gray-200 shadow-xl p-8">
                  <div className="bg-red-50 p-6 rounded-full mb-4">
                    <svg className="w-16 h-16 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <span className="text-gray-900 font-bold text-lg">PDF Document</span>
                  <span className="text-gray-500 text-sm">Securely Stored</span>
                </div>
              )}
            </div>

            <a
              href={cert.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-sm py-4 bg-blue-600 text-white rounded-2xl text-center font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-blue-200 shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
              </svg>
              View Full Document
            </a>
          </div>

          {/* Right Side: Verification Details */}
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
            <div className="flex justify-between items-start mb-10">
              <div className="space-y-1">
                <h2 className="text-xs font-black text-blue-600 uppercase tracking-widest">CredCheck Verified</h2>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  Secure Blockchain-Style ID
                </div>
              </div>
              {getStatusBadge(cert.status)}
            </div>

            <div className="space-y-6 mb-12">
              <header>
                <h1 className="text-3xl font-black text-gray-900 mb-1 leading-tight">{cert.title}</h1>
                <p className="text-gray-500 font-medium">{cert.organization}</p>
              </header>

              <div className="grid grid-cols-2 gap-8 py-8 border-y border-gray-100">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Owner</span>
                  <p className="font-bold text-gray-900 border-l-2 border-blue-500 pl-3">{cert.studentId?.name}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Issuer</span>
                  <p className="font-bold text-gray-900 border-l-2 border-gray-200 pl-3">{cert.organization}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Verifier</span>
                  <p className="font-bold text-gray-900 border-l-2 border-gray-200 pl-3">{verifierLabel}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Date</span>
                  <p className="font-bold text-gray-900 border-l-2 border-gray-200 pl-3">{issuedOn}</p>
                </div>
              </div>
            </div>

            {cert.status === "approved" && cert.qrCodeUrl && (
              <div className="mt-auto bg-gray-50 rounded-3xl p-6 border border-gray-100 flex items-center gap-6">
                <div className="bg-white p-2 rounded-xl shadow-inner border border-gray-100">
                  <img src={cert.qrCodeUrl} alt="Verification QR" className="w-24 h-24" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Official QR Code</h4>
                  <p className="text-xs text-gray-500 mt-1 mb-3">Scan this code to verify this specific document instantly.</p>
                  <a 
                    href={cert.qrCodeUrl} 
                    download={`verify-${cert.publicId}.png`}
                    className="text-blue-600 text-xs font-bold hover:underline"
                  >
                    Download QR Code
                  </a>
                </div>
              </div>
            )}
            
            <div className="mt-8 pt-8 border-t border-gray-100">
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 text-center">Public Verification Link</p>
               <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-xl border border-gray-200">
                 <input 
                   readOnly 
                   value={cert.publicUrl} 
                   className="flex-1 bg-transparent text-xs font-mono text-gray-500 outline-none px-2 overflow-hidden text-ellipsis whitespace-nowrap"
                 />
                 <button 
                   onClick={() => {
                     const copyText = cert.publicUrl;
                     if (navigator.clipboard && window.isSecureContext) {
                       navigator.clipboard.writeText(copyText).then(() => {
                         alert("Link copied!");
                       });
                     } else {
                       const textArea = document.createElement("textarea");
                       textArea.value = copyText;
                       document.body.appendChild(textArea);
                       textArea.select();
                       try {
                         document.execCommand('copy');
                         alert("Link copied!");
                       } catch (err) {
                         console.error('Fallback copy failed', err);
                       }
                       document.body.removeChild(textArea);
                     }
                   }}
                   className="bg-white p-2 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors shadow-sm"
                   title="Copy Link"
                 >
                   <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
                   </svg>
                 </button>
               </div>
               <p className="text-[10px] font-mono text-gray-400 mt-4 text-center">
                 Verify ID: {cert.publicId}
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
