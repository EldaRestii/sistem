import { FaHome, FaFileUpload, FaHistory, FaChartLine, FaChartPie, FaSignOutAlt } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Sidebarpetani = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const activeMenu = params.get("menu") || "tampilan";

  const menuItems = [
    { key: "tampilan", label: "Tampilan Petani", icon: <FaHome /> },
    { key: "InputDokumen", label: "Input Dokumen Harga", icon: <FaFileUpload /> },
    { key: "riwayatLaporan", label: "Riwayat Laporan", icon: <FaHistory /> },
    { key: "fluktuasiHarga", label: "Fluktuasi Harga", icon: <FaChartLine /> },
    { key: "prediksiHarga", label: "Prediksi Harga", icon: <FaChartPie /> },
  ];

  const handleLogout = () => {
    // Jika ada proses logout, jalankan di sini, misal clear session, token, dll

    // Redirect ke halaman landing ("/")
    navigate("/");
  };

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 p-4 text-green-600 font-bold text-2xl">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
          </svg>
          <span>Harga Sayuran</span>
        </div>

        <div className="px-4 py-2 text-sm font-semibold text-gray-400">Petani</div>

        <div className="px-4 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <img
              className="w-10 h-10 rounded-full"
              src="akun.png"
              alt="Petani"
            />
            <div>
              <p className="text-xs text-gray-500">Petani</p>
            </div>
          </div>
        </div>

        <nav className="px-4 py-4 space-y-4">
          {menuItems.map(({ key, label, icon }) => (
            <Link
              key={key}
              to={`/tampilanpetani?menu=${key}`}
              className={`flex items-center gap-3 text-gray-700 hover:text-green-600 cursor-pointer rounded px-3 py-2 transition-colors ${
                activeMenu === key ? "bg-green-100 font-semibold text-green-700" : ""
              }`}
            >
              <div className="text-lg">{icon}</div>
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="px-4 py-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-600 hover:text-red-800 text-sm font-semibold"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebarpetani;
