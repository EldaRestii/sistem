import React, { useState } from "react";

const KOMODITAS_OPTIONS = [
  { label: "Cabai Merah", value: "Cabe Merah" },
  { label: "Tomat", value: "Tomat" },
  { label: "Wortel", value: "Wortel" },
  { label: "Kentang", value: "Kentang" },
  { label: "Kol", value: "Kol" },
];

const CUACA_OPTIONS = ["Berawan", "Hujan", "Panas"];

const Prediksi = () => {
  const [form, setForm] = useState({
    komoditas: "",
    tanggal: "",
    rr: "",
    ss: "",
    cuaca: "",
  });
  const [hasil, setHasil] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { komoditas, tanggal, rr, ss, cuaca } = form;
    if (!komoditas || !tanggal || !rr || !ss || !cuaca) {
      alert("Mohon lengkapi semua data input.");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/forecast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ komoditas, tanggal, rr, ss, cuaca }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert("Terjadi kesalahan: " + data.error);
        return;
      }

      setHasil(data);
    } catch (error) {
      console.error("Error:", error);
      alert("Gagal mengambil data prediksi.");
    }
  };

  return (
    <div className="min-h-screen bg-green-200 p-6 pt-24 font-sans">
      <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-8">
        <h2 className="text-2xl font-bold text-green-700 mb-2 text-center">
          Prediksi Harga Sayuran
        </h2>

        <p className="text-sm text-gray-600 text-center mb-6">
          Data <strong>Curah Hujan (RR)</strong> dan{" "}
          <strong>Penyinaran Matahari (SS)</strong> dapat diperoleh dari{" "}
          <a
            href="https://www.bmkg.go.id"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-700 underline"
          >
            situs BMKG
          </a>.
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Komoditas */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Pilih Komoditas
            </label>
            <select
              name="komoditas"
              value={form.komoditas}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-600"
              required
            >
              <option value="">-- Pilih Komoditas --</option>
              {KOMODITAS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Tanggal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tanggal Prediksi
            </label>
            <input
              type="date"
              name="tanggal"
              value={form.tanggal}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-600"
              required
            />
          </div>

          {/* RR */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Curah Hujan (RR)
            </label>
            <input
              type="number"
              name="rr"
              value={form.rr}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-600"
              placeholder="Masukkan nilai RR (mm)"
              required
            />
          </div>

          {/* SS */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Penyinaran Matahari (SS)
            </label>
            <input
              type="number"
              name="ss"
              value={form.ss}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-600"
              placeholder="Masukkan nilai SS (jam)"
              required
            />
          </div>

          {/* Cuaca */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Kondisi Cuaca
            </label>
            <select
              name="cuaca"
              value={form.cuaca}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-600"
              required
            >
              <option value="">-- Pilih Cuaca --</option>
              {CUACA_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
          >
            Prediksi
          </button>
        </form>

        {/* HASIL */}
        {hasil?.forecast && (
          <div className="mt-6 p-4 bg-green-100 border border-green-300 rounded-md text-green-800">
            <p className="mb-2">
              Hasil prediksi harga <strong>{hasil.komoditas}</strong> hingga tanggal{" "}
              <strong>{form.tanggal}</strong>:
            </p>
            <ul className="list-disc list-inside text-sm space-y-1">
              {hasil.forecast.map((item, index) => (
                <li key={index}>
                  <strong>{item.tanggal}</strong>: Rp {item.harga_prediksi.toFixed(0)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Prediksi;
