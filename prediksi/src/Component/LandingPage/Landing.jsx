import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaSignInAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const Landing = () => {
  const navigate = useNavigate(); // ✅ Tambah ini
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans scroll-smooth">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-green-700">HargaSayur</h1>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <button
              onClick={() => handleScroll("home")}
              className="hover:text-green-600 transition duration-300"
            >
              Home
            </button>
            <button
              onClick={() => handleScroll("about")}
              className="hover:text-green-600 transition duration-300"
            >
              About
            </button>
            <Link
              to="/prediksi"
              className="hover:text-green-600 transition duration-300"
            >
              Prediksi
            </Link>
          </nav>
          <Link
            to="/login"
            className="flex items-center space-x-2 text-green-600 hover:text-green-700 transition duration-300"
          >
            <FaSignInAlt />
            <span>Login</span>
          </Link>
        </div>
      </header>

      {/* Home Section */}
      <section
        id="home"
        className="pt-36 pb-24 text-center bg-gradient-to-b from-green-100 to-white text-green-900"
      >
        <div className="max-w-4xl mx-auto px-4">
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-6 font-[Playfair_Display]"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Prediksi Harga Sayuran Harian
          </motion.h2>
    
          <motion.p
            className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Pernah bingung kenapa harga sayur naik turun nggak jelas? Di sini, kami
            bantu kamu untuk tahu perkiraan harga sayuran secara akurat dan mudah
            dipahami. Dengan data dari berbagai sumber dan teknologi prediksi
            terbaru. Kamu bisa lihat tren harga sayur setiap hari. Ini bukan cuma
            buat petani atau pedagang aja lohh tetapi juga buat kamu yang pengen
            belanja pintar tanpa takut kebanyakan bayar. Mulai dari harga cabai,
            tomat, sampai wortel, semua ada prediksinya di sini!
          </motion.p>
          <motion.p
            className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {/* ...deskripsi... */}
          </motion.p>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-24 px-6 bg-gradient-to-t from-white to-green-50"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.img
            src="sayuran.png"
            alt="Kumpulan Sayuran"
            className="w-80 mx-auto rounded-full shadow-lg hover:scale-105 transition duration-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          />

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold text-green-700 mb-6 font-[Playfair_Display]">
              Tentang Aplikasi
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              Website ini dibuat khusus untuk membantu kamu memantau dan memprediksi
              harga sayuran harga sayuran dengan mudah dan cepat. Kami mengumpulkan data harga dari
              berbagai pasar tradisional dan sumber terpercaya, lalu mengolahnya dengan
              teknologi analisis terbaru supaya kamu bisa tahu kapan waktu terbaik untuk
              jual atau beli sayuran.
            </p>

            {/* Tombol Fluktuasi Harga */}
            <button
              onClick={() => navigate("/Fluktuasi")}
              className="mt-6 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition duration-300"
            >
              Lihat Fluktuasi Harga
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-white border-t text-gray-500 text-sm">
        &copy; 2025 HargaSayuran. 
      </footer>
    </div>
  );
};

export default Landing;
