import React, { useState } from "react";
import API from "../services/api";
import { UploadCloud, CheckCircle2 } from "lucide-react";

const UploadForm = () => {
  const [file, setFile] = useState(null);
  const [qrCode, setQrCode] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file");
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await API.post("/upload", formData);
      setQrCode(res.data.qrCode);
    } catch {
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md"
        data-aos="fade-up"
      >
        <h1
          className="text-2xl font-bold text-center mb-6 text-indigo-700"
          data-aos="zoom-in"
        >
          QuickDoc Verifier
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center space-y-4"
          data-aos="fade-up"
        >
          <label
            htmlFor="file"
            className="w-full flex flex-col items-center justify-center border-2 border-dashed border-indigo-300 rounded-xl py-10 cursor-pointer bg-indigo-50 hover:bg-indigo-100 transition"
          >
            <UploadCloud className="text-indigo-500 mb-2" size={36} />
            <span className="text-gray-600">
              {file ? file.name : "Click to select your document"}
            </span>
            <input
              type="file"
              id="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="hidden"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
            data-aos="zoom-in"
          >
            {loading ? "Uploading..." : "Upload & Generate QR"}
          </button>
        </form>

        {qrCode && (
          <div className="mt-6 text-center" data-aos="fade-up">
            <CheckCircle2 size={32} className="text-green-500 mx-auto mb-2" />
            <p className="text-gray-700 mb-2">Document uploaded successfully!</p>
            <p className="text-sm text-gray-500">Scan the QR code below to verify</p>
            <img src={qrCode} alt="QR Code" className="mx-auto mt-3 w-40 h-40" />
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadForm;
