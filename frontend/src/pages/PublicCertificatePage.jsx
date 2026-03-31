import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function PublicCertificatePage() {
  const { id } = useParams();
  const [cert, setCert] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/certificates/public/${id}`)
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
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center">
        <div className="bg-red-50 text-red-700 p-8 rounded-lg shadow-sm border border-red-200 inline-block max-w-md">
          <h2 className="text-3xl font-bold mb-3">Certificate Not Found</h2>
          <p className="mb-6 text-gray-600">
            The verification link is invalid or the certificate is no longer available.
          </p>
          <button
            onClick={() => window.location.href = "/"}
            className="bg-red-100 text-red-700 px-6 py-2 rounded-full font-semibold hover:bg-red-200 transition-colors"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case "verified":
        return <span className="px-4 py-1.5 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-200 uppercase tracking-widest shadow-sm">Verified</span>;
      case "pending":
        return <span className="px-4 py-1.5 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full border border-yellow-200 uppercase tracking-widest shadow-sm">Pending</span>;
      case "rejected":
        return <span className="px-4 py-1.5 bg-red-100 text-red-700 text-xs font-bold rounded-full border border-red-200 uppercase tracking-widest shadow-sm">Rejected</span>;
      default:
        return null;
    }
  };

  const isImage = cert.fileUrl?.match(/\.(jpeg|jpg|gif|png|webp)$/i) != null;
  const fullFileUrl = cert.fileUrl?.startsWith("http") ? cert.fileUrl : `http://10.0.97.182:5000${cert.fileUrl}`;
  const canShowQr = cert.status === "verified" && cert.qrCodeUrl;
  const verifierLabel = cert.status === "verified" ? cert.verifierId?.name || "System" : "Not yet verified";
  const issuedOn = new Date(cert.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-100">
        <div className="h-2 bg-blue-600"></div>

        <div className="p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/3 flex flex-col items-center">
              <div className="w-full mb-6 relative group">
                {isImage ? (
                  <div className="relative">
                    <img
                      src={fullFileUrl}
                      alt="Certificate Preview"
                      className="w-full h-auto rounded-xl shadow-lg border border-gray-200 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-5 transition-all rounded-xl pointer-events-none"></div>
                  </div>
                ) : (
                  <div className="w-full aspect-[4/5] bg-gray-50 rounded-xl flex flex-col items-center justify-center border border-dashed border-gray-300 shadow-inner">
                    <svg className="w-16 h-16 text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                    </svg>
                    <span className="text-gray-400 font-medium tracking-tight">PDF Certificate</span>
                  </div>
                )}
              </div>

              <a
                href={fullFileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-gray-900 text-white rounded-xl text-center font-bold hover:bg-gray-800 transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-xl active:scale-[0.98]"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
                {isImage ? "View Certificate" : "View Certificate PDF"}
              </a>
            </div>

            <div className="md:w-2/3 flex flex-col">
              <div className="mb-10 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-lg">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></div>
                  Verification Service
                </div>
                {getStatusBadge(cert.status)}
              </div>

              <h1 className="text-4xl font-extrabold text-gray-900 mb-2 leading-tight tracking-tight">
                {cert.title}
              </h1>
              <p className="text-lg text-gray-500 mb-4 font-medium">{cert.organization}</p>
              <p className="text-base text-gray-600 mb-10">
                Student Name: <span className="font-semibold text-gray-900">{cert.studentId?.name || "Unknown"}</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-8 pt-10 border-t border-gray-100">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] block">Recipient Name</span>
                  <span className="text-xl font-bold text-gray-800 capitalize leading-tight block">{cert.studentId?.name || "Unknown"}</span>
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] block">Issuing Body</span>
                  <span className="text-xl font-bold text-gray-800 capitalize leading-tight block">{cert.organization}</span>
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] block">Verified By</span>
                  <span className="text-xl font-bold text-gray-800 leading-tight block">{verifierLabel}</span>
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] block">Issued On</span>
                  <span className="text-xl font-bold text-gray-800 leading-tight block">{issuedOn}</span>
                </div>
              </div>

              <div className="mt-auto pt-12 space-y-6">
                {canShowQr && (
                  <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                      <div className="bg-white p-3 rounded-2xl shadow-sm border border-blue-100">
                        <img
                          src={cert.qrCodeUrl}
                          alt="QR code linking to the public certificate verification page"
                          className="w-36 h-36"
                        />
                      </div>

                      <div className="flex-1 text-center sm:text-left">
                        <p className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.25em] mb-2">Scan to Verify</p>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Instant mobile verification</h3>
                        <p className="text-sm text-gray-600 mb-4">
                          Scan this QR code to open this public certificate record directly. It contains only the public verification link.
                        </p>
                        <a
                          href={cert.qrCodeUrl}
                          download={`qr-code-${cert.publicLinkId}.png`}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                          </svg>
                          Download QR
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Fingerprint ID</p>
                      <p className="font-mono text-sm text-gray-500 break-all bg-white px-3 py-1.5 rounded-lg border border-gray-200">
                        {cert.publicLinkId ? `CC-SEC-${cert.publicLinkId.slice(0, 8).toUpperCase()}` : "Unavailable"}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-gray-400 opacity-60">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <p className="text-center text-[10px] text-gray-400 mt-6 leading-relaxed px-4 italic">
                  This public page is read-only and exists only to confirm certificate authenticity and verification status.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
