import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

import InputDokumen from "./InputDokumen";
import RiwayatLaporan from "./RiwayatLaporan";
import Fluktuasi from "./Fluktuasi";
import Prediksi from "./Prediksi";
import { FaSignOutAlt } from "react-icons/fa";

const DefaultTampilan = () => {
  return <div>Selamat datang di tampilan utama petani!</div>;
};

const TampilanPetani = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const activeMenu = params.get("menu") || "tampilan";

  const handleLogout = () => {
    // Hapus token atau data login jika ada
    localStorage.removeItem("token"); // Sesuaikan jika pakai cookie/sessionStorage
    navigate("/"); // Arahkan ke landing page
  };

  const renderContent = () => {
    switch (activeMenu) {
      case "InputDokumen":
        return <InputDokumen />;
      case "riwayatLaporan":
        return <RiwayatLaporan />;
      case "fluktuasiHarga":
        return <Fluktuasi />;
      case "prediksiHarga":
        return <Prediksi />;
      case "tampilan":
      default:
        return <DefaultTampilan />;
    }
  };

  return (
    <div className="flex flex-col h-screen">

      {/* Konten Utama */}
      <div className="flex-1 p-6">{renderContent()}</div>
    </div>
  );
};

export default TampilanPetani;
