import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./Component/Superadmin/Sidebar"; // 
import Dashboard from "./Component/Superadmin/Dashboard";
import DokumenHarga from "./Component/Superadmin/DokumenHarga";
import TampilanUtama from "./Component/Superadmin/TampilanUtama";
import Landing from "./Component/LandingPage/Landing";
import Login from "./Component/LandingPage/Login";
import Prediksi from "./Component/LandingPage/Prediksi";
import KelolaAkun from "./Component/Superadmin/KelolaAkun";
import Laporan from "./Component/Superadmin/Laporan";
import SidebarPetani from "./Component/Pengguna/Sidebarpetani";
import TampilanPetani from "./Component/Pengguna/TampilanPetani";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Prediksi" element={<Prediksi />} />

        {/* Superadmin Routes */}
        <Route
          path="/dashboard"
          element={
            <div className="flex min-h-screen">
              <Sidebar />
              <div className="flex-1 p-4">
                <Dashboard />
              </div>
            </div>
          }
        />
        <Route
          path="/DokumenHarga"
          element={
            <div className="flex min-h-screen">
              <Sidebar />
              <div className="flex-1 p-4">
                <DokumenHarga />
              </div>
            </div>
          }
        />
        <Route
          path="/TampilanUtama"
          element={
            <div className="flex min-h-screen">
              <Sidebar />
              <div className="flex-1 p-4">
                <TampilanUtama />
              </div>
            </div>
          }
        />
        <Route
          path="/KelolaAkun"
          element={
            <div className="flex min-h-screen">
              <Sidebar />
              <div className="flex-1 p-4">
                <KelolaAkun />
              </div>
            </div>
          }
        />
        <Route
          path="/Laporan"
          element={
            <div className="flex min-h-screen">
              <Sidebar />
              <div className="flex-1 p-4">
                <Laporan />
              </div>
            </div>
          }
        />
        {/* Tambahkan route lain superadmin... */}

        {/* Petani Routes */}
        <Route
          path="/tampilanpetani"
          element={
            <div className="flex min-h-screen">
              <SidebarPetani />
              <main className="flex-1 p-4 overflow-auto">
                <TampilanPetani />
              </main>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
