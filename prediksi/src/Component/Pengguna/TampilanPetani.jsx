import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { db, auth } from "../../firebase";
import {
  collection,
  query,
  onSnapshot,
  orderBy,
  where,
  getDocs,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import {
  FaSignOutAlt,
  FaFileAlt,
  FaHistory,
  FaChartLine,
  FaUser,
  FaIdBadge,
} from "react-icons/fa";

import InputDokumen from "./InputDokumen";
import RiwayatLaporan from "./RiwayatLaporan";
import Profil from "./Profil";

const TampilanPetani = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const activeMenu = params.get("menu") || "fluktuasiHarga";

  const [data, setData] = useState([]);
  const [selectedCommodity, setSelectedCommodity] = useState("Tomat");
  const [userProfile, setUserProfile] = useState(null);

  const komoditasList = ["Tomat", "Cabai Merah", "Kentang", "Kol", "Wortel"];

  // Mendapatkan data grafik harga
  useEffect(() => {
    const q = query(collection(db, "harga_sayur"), orderBy("tanggal"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allData = snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));

      const filtered = allData
        .filter((item) => item.komoditas === selectedCommodity)
        .map((item) => ({
          tanggal: item.tanggal,
          harga: Number(item.harga),
        }))
        .sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));

      setData(filtered);
    });

    return () => unsubscribe();
  }, [selectedCommodity]);

  // Mendapatkan profil user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const q = query(
            collection(db, "users"),
            where("email", "==", user.email)
          );
          const querySnapshot = await getDocs(q);

          if (!querySnapshot.empty) {
            const docSnap = querySnapshot.docs[0];
            setUserProfile({ ...docSnap.data(), uid: docSnap.id });
          } else {
            console.log("❌ Data user tidak ditemukan di Firestore");
          }
        } catch (error) {
          console.error("🔥 Error saat mengambil profil:", error);
        }
      } else {
        console.log("🔐 Belum login.");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const menuItems = [
    { label: "Fluktuasi Harga", value: "fluktuasiHarga", icon: <FaChartLine /> },
    { label: "Input Dokumen Harga", value: "InputDokumen", icon: <FaFileAlt /> },
    { label: "Riwayat Laporan", value: "RiwayatLaporan", icon: <FaHistory /> },
    { label: "Profil Saya", value: "Profil", icon: <FaIdBadge /> },
  ];

  const renderContent = () => {
    switch (activeMenu) {
      case "fluktuasiHarga":
        return (
          <>
            <h1 className="text-3xl font-bold text-green-700 mb-6">📊 Fluktuasi Harga Sayur</h1>
            <select
              value={selectedCommodity}
              onChange={(e) => setSelectedCommodity(e.target.value)}
              className="mb-6 px-4 py-2 border rounded-md shadow-sm"
            >
              {komoditasList.map((komoditas) => (
                <option key={komoditas} value={komoditas}>
                  {komoditas}
                </option>
              ))}
            </select>
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h2 className="text-lg font-semibold text-gray-700 mb-4">📈 Grafik Harga</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="tanggal" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="harga" stroke="#16a34a" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-700 mb-4">📅 Data Tabel</h2>
              <table className="w-full table-auto border border-green-200 text-center">
                <thead className="bg-green-100">
                  <tr>
                    <th className="p-2 border">Tanggal</th>
                    <th className="p-2 border">Harga</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length === 0 ? (
                    <tr>
                      <td colSpan="2" className="py-4 text-gray-500">
                        Data tidak tersedia
                      </td>
                    </tr>
                  ) : (
                    data.map((item, index) => (
                      <tr key={index}>
                        <td className="border p-2">{item.tanggal}</td>
                        <td className="border p-2">
                          Rp {item.harga.toLocaleString("id-ID")}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        );
      case "InputDokumen":
        return <InputDokumen />;
      case "RiwayatLaporan":
        return <RiwayatLaporan />;
      case "Profil":
        return userProfile ? (
          <Profil userId={userProfile.uid} />
        ) : (
          <p>⏳ Memuat data profil...</p>
        );
      default:
        return <div>Silakan pilih menu di sidebar</div>;
    }
  };

  return (
    <div className="flex h-screen">
      <div className="w-64 bg-green-700 text-white p-4 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center">🌿 Harga Sayuran</h2>
          <div className="flex items-center mb-8">
            <FaUser className="text-3xl mr-2" />
            <div>
              <p className="font-semibold">{userProfile?.name || "Pengguna"}</p>
            </div>
          </div>
          {menuItems.map((item) => (
            <button
              key={item.value}
              className={`flex items-center w-full px-4 py-2 mb-2 rounded-lg transition-colors ${
                activeMenu === item.value
                  ? "bg-green-500 text-white"
                  : "hover:bg-green-600 hover:text-white"
              }`}
              onClick={() => navigate(`?menu=${item.value}`)}
            >
              <span className="mr-3">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        <button
          className="flex items-center text-red-200 hover:text-white hover:bg-red-600 p-2 rounded-md"
          onClick={handleLogout}
        >
          <FaSignOutAlt className="mr-2" /> Logout
        </button>
      </div>

      <div className="flex-1 bg-gray-100 p-6 overflow-y-auto">{renderContent()}</div>
    </div>
  );
};

export default TampilanPetani;
