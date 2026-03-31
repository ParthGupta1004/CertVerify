import { useState } from "react";
import api from "../api/axios";

export default function UploadForm({ refresh }) {
  const [form, setForm] = useState({ title: '', organization: '', verifierEmail: '' });
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    if (e.target.name === 'file') {
        setFile(e.target.files[0]);
    } else {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('organization', form.organization);
    formData.append('verifierEmail', form.verifierEmail);
    if (file) formData.append('file', file);

    try {
        await api.post("/certificates/upload", formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        alert("Certificate submitted successfully. Verifier has been notified via email.");
        setForm({ title: '', organization: '', verifierEmail: '' });
        setFile(null);
        refresh();
    } catch (err) {
        console.error("Upload failed", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h2 className="text-xl font-bold">Upload Certificate</h2>
      <input name="title" value={form.title} placeholder="Title" onChange={handleChange} className="input" />
      <input name="organization" value={form.organization} placeholder="Organization" onChange={handleChange} className="input" />
      <input name="verifierEmail" value={form.verifierEmail} placeholder="Verifier Email" onChange={handleChange} className="input" />
      <input type="file" name="file" onChange={handleChange} className="input" />
      <button className="btn-primary w-full">Upload</button>
    </form>
  );
}
