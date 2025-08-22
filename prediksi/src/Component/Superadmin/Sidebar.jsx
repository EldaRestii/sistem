import React, { useEffect, useState } from "react";
import { Home, FileText, Users, LogOut } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { auth, db } from "../../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [userProfile, setUserProfile] = useState(null);

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const q = query(collection(db, "users"), where("email", "==", user.email));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          const userData = querySnapshot.docs[0].data();
          setUserProfile({
            name: userData.name,
            email: user.email,
            role: userData.role || "Pengguna",
          });
        }
      } else {
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <aside className="w-64 bg-white bg-opacity-90 backdrop-blur-md border-r min-h-screen flex flex-col justify-between shadow-xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-400 via-green-500 to-green-600 p-6 text-white rounded-br-3xl">
        <h1 className="text-xl font-bold tracking-wide">Sayur App</h1>
        <p className="text-sm mt-1 opacity-90">Dashboard</p>
      </div>

      {/* Profile & Menu */}
      <div className="px-6 py-4 flex-1 space-y-6 text-gray-700">
        {/* Profile */}
        {userProfile && (
          <div className="flex items-center gap-4 bg-green-50 p-3 rounded-xl shadow-sm">
            <img src="/akun.png" alt="User" className="w-10 h-10 rounded-full border" />
            <div>
              <div className="font-semibold text-green-700">{userProfile.name}</div>
            </div>
          </div>
        )}

        {/* Menu */}
        <nav className="flex flex-col gap-2">
          <SidebarLink to="/dashboard" icon={<Home />} label="Tampilan Utama" active={isActive("/dashboard")} />
          <SidebarLink to="/DokumenHarga" icon={<FileText />} label="Dokumen Harga" active={isActive("/DokumenHarga")} />
          <SidebarLink to="/KelolaAkun" icon={<Users />} label="Kelola Akun" active={isActive("/KelolaAkun")} />
          <SidebarLink to="/profil" icon={<Users />} label="Profil" active={isActive("/profil")} />
        </nav>
      </div>

      {/* Logout */}
      <div className="p-6 border-t">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 text-red-600 hover:text-red-700 transition hover:scale-105"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

const SidebarLink = ({ to, icon, label, active }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-2 rounded-xl font-medium transition-all duration-200
      ${active
        ? "bg-green-100 text-green-800 shadow-md"
        : "text-gray-600 hover:bg-green-50 hover:text-green-700 hover:shadow-sm"
      }`}
  >
    <div className="w-5 h-5">{icon}</div>
    {label}
  </Link>
);

export default Sidebar;
