import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { ShieldCheck, ShieldAlert } from "lucide-react";

const VerifyPage = () => {
  const { hash } = useParams();
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await API.get(`/verify/${hash}`);
        setStatus(res.data.valid ? "valid" : "invalid");
      } catch {
        setStatus("invalid");
      } finally {
        setLoading(false);
      }
    };
    verify();
  }, [hash]);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 text-lg">
        Verifying document...
      </div>
    );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4">
      {status === "valid" ? (
        <div
          className="text-center bg-white shadow-lg p-8 rounded-2xl"
          data-aos="zoom-in-up"
        >
          <ShieldCheck size={64} className="text-green-500 mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-green-700 mb-2">
            Document Verified ✅
          </h1>
          <p className="text-gray-600">
            This document is authentic and exists in our verification database.
          </p>
        </div>
      ) : (
        <div
          className="text-center bg-white shadow-lg p-8 rounded-2xl"
          data-aos="zoom-in-up"
        >
          <ShieldAlert size={64} className="text-red-500 mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-red-700 mb-2">
            Invalid Document ❌
          </h1>
          <p className="text-gray-600">
            The provided document hash does not exist or has been tampered with.
          </p>
        </div>
      )}
    </div>
  );
};

export default VerifyPage;
