import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { doc, getDoc } from "firebase/firestore";

const Profil = ({ userId }) => {
  const [profil, setProfil] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfil = async () => {
      try {
        const docRef = doc(db, "users", userId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProfil(docSnap.data());
        } else {
          console.warn("⚠️ Data profil tidak ditemukan.");
        }
      } catch (error) {
        console.error("❌ Gagal mengambil data profil:", error);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchProfil();
    }
  }, [userId]);

  if (loading) {
    return <p className="text-gray-600">⏳ Memuat data profil...</p>;
  }

  if (!profil) {
    return <p className="text-red-500">⚠️ Profil tidak tersedia.</p>;
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h1 className="text-2xl font-bold text-green-700 mb-4">👤 Profil </h1>
      <div className="space-y-3 text-gray-700">
        <p><strong>Nama:</strong> {profil.name || "-"}</p>
        <p><strong>Email:</strong> {profil.email || "-"}</p>
        <p><strong>Role:</strong> {profil.role || "-"}</p>
        <p><strong>Password:</strong> {profil.password || "Tidak tersedia"}</p>
      </div>
    </div>
  );
};

export default Profil;
