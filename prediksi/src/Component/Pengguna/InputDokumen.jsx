// src/Component/Pengguna/InputDokumen.jsx

import { useState } from "react";
import { db } from "../../firebase"; 
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function InputDokumen() {
  const [formData, setFormData] = useState({
    komoditas: "",
    harga: "",
    tanggal: "",
    rr: "", // Curah hujan
    ss: "", // Penyinaran matahari
    cuaca: "", // Kondisi cuaca
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [lastSubmitted, setLastSubmitted] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await addDoc(collection(db, "harga_sayur"), {
        komoditas: formData.komoditas,
        harga: Number(formData.harga),
        tanggal: formData.tanggal,
        rr: Number(formData.rr),
        ss: Number(formData.ss),
        cuaca: formData.cuaca,
        createdAt: serverTimestamp(),
      });

      setSuccess(true);
      setLastSubmitted(formData);
      setFormData({
        komoditas: "",
        harga: "",
        tanggal: "",
        rr: "",
        ss: "",
        cuaca: "",
      });
    } catch (err) {
      console.error(err);
      setError("Gagal menyimpan data. Coba lagi.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl">
      <h2 className="text-2xl font-semibold text-center mb-4">Input Harga Sayuran</h2>

      <p className="text-sm text-gray-600 mb-4">
        Informasi cuaca seperti <strong>curah hujan (RR)</strong>, <strong>penyinaran matahari (SS)</strong>, dan
        <strong> kondisi cuaca</strong> dapat dilihat di situs resmi{" "}
        <a
          href="https://dataonline.bmkg.go.id/dataonline-home"
          className="text-blue-500 underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          BMKG
        </a>.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Komoditas */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Komoditas</label>
          <select
            name="komoditas"
            value={formData.komoditas}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="">-- Pilih Komoditas --</option>
            <option value="Cabai Merah">Cabai Merah</option>
            <option value="Tomat">Tomat</option>
            <option value="Wortel">Wortel</option>
            <option value="Kentang">Kentang</option>
            <option value="Kol">Kol</option>
          </select>
        </div>

        {/* Harga */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Harga (Rp)</label>
          <input
            type="number"
            name="harga"
            value={formData.harga}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Contoh: 12000"
            min={0}
          />
        </div>

        {/* Tanggal */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Tanggal</label>
          <input
            type="date"
            name="tanggal"
            value={formData.tanggal}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        {/* Curah Hujan */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Curah Hujan (RR) mm</label>
          <input
            type="number"
            name="rr"
            value={formData.rr}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Contoh: 12.5"
            min={0}
            step="0.1"
          />
        </div>

        {/* Penyinaran Matahari */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Penyinaran Matahari (SS) jam</label>
          <input
            type="number"
            name="ss"
            value={formData.ss}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Contoh: 7.2"
            min={0}
            step="0.1"
          />
        </div>

        {/* Kondisi Cuaca */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Kondisi Cuaca</label>
          <select
            name="cuaca"
            value={formData.cuaca}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="">-- Pilih Cuaca --</option>
            <option value="Berawan">Berawan</option>
            <option value="Hujan">Hujan</option>
            <option value="Panas">Panas</option>
          </select>
        </div>

        {/* Tombol Simpan */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition duration-200 disabled:bg-green-300"
        >
          {loading ? "Menyimpan..." : "Simpan Data"}
        </button>

        {/* Feedback */}
        {success && <p className="text-green-600 mt-2">✅ Data berhasil disimpan!</p>}
        {error && <p className="text-red-600 mt-2">{error}</p>}
      </form>

      {/* Data terakhir dikirim */}
      {lastSubmitted && (
        <div className="mt-6 p-4 bg-green-50 border border-green-300 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">📌 Data Terakhir Dikirim:</h3>
          <p><strong>Komoditas:</strong> {lastSubmitted.komoditas}</p>
          <p><strong>Harga:</strong> Rp {Number(lastSubmitted.harga).toLocaleString("id-ID")}</p>
          <p><strong>Tanggal:</strong> {lastSubmitted.tanggal}</p>
          <p><strong>Curah Hujan (RR):</strong> {lastSubmitted.rr} mm</p>
          <p><strong>Penyinaran Matahari (SS):</strong> {lastSubmitted.ss} jam</p>
          <p><strong>Kondisi Cuaca:</strong> {lastSubmitted.cuaca}</p>
        </div>
      )}
    </div>
  );
}
