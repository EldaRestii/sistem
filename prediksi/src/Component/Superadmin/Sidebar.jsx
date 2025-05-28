import React from "react";
import { Home, FileText, Users, BarChart2, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Kalau ada proses logout, lakukan di sini
    // Contoh: clear localStorage, Firebase signOut, dll
    // localStorage.removeItem('token');

    // Setelah itu navigasi ke landing page ("/")
    navigate("/");
  };

  return (
    <aside className="w-64 bg-white shadow-md min-h-screen border-r">
      <div className="p-6 border-b"></div>

      <div className="p-4 space-y-6 text-gray-700 text-sm">
        <div className="px-2 text-gray-500 text-xs uppercase tracking-wider">Welcome</div>
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-green-50 transition">
          <img
            src="/akun.png"
            alt="User"
            className="w-10 h-10 rounded-full border"
          />
          <div>
            <div className="font-semibold text-green-800">Elda R</div>
            <div className="text-xs text-gray-500">Petugas</div>
          </div>
        </div>

        <nav className="flex flex-col space-y-2">
          <Link to="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-green-100 transition text-green-800 font-medium">
            <Home className="w-5 h-5" /> Tampilan Utama
          </Link>
          <Link to="/DokumenHarga" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-green-100 transition">
            <FileText className="w-5 h-5" /> Dokumen Harga
          </Link>
          <Link to="/KelolaAkun" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-green-100 transition">
            <Users className="w-5 h-5" /> Kelola Akun
          </Link>
          <Link to="/laporan" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-green-100 transition">
            <BarChart2 className="w-5 h-5" /> Laporan
          </Link>
        </nav>

        <div className="mt-10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-600 hover:text-red-800 text-sm"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
