import React, { useState } from "react";

const Prediksi = () => {
  const [komoditas, setKomoditas] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [hasil, setHasil] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulasi hasil prediksi (nanti diganti dengan fetch ke backend)
    setHasil({
      komoditas,
      tanggal,
      prediksi: "Naik", // bisa juga "Turun"
    });
  };

  return (
    <div className="min-h-screen bg-green-200 p-6 pt-24 font-sans">
      <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-8">
        <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">
          Prediksi Harga Sayuran
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Pilih Komoditas
            </label>
            <select
              value={komoditas}
              onChange={(e) => setKomoditas(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-600"
            >
              <option value="">-- Pilih Komoditas --</option>
              <option value="Cabai Merah">Cabai Merah</option>
              <option value="Tomat">Tomat</option>
              <option value="Wortel">Wortel</option>
              <option value="Kentang">Kentang</option>
              <option value="Kol">Kol</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tanggal Prediksi
            </label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-600"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
          >
            Prediksi
          </button>
        </form>

        {hasil && (
          <div className="mt-6 p-4 bg-green-100 border border-green-300 rounded-md text-green-800">
            <p>
              Prediksi harga untuk <strong>{hasil.komoditas}</strong> pada tanggal{" "}
              <strong>{hasil.tanggal}</strong> diperkirakan akan{" "}
              <strong>{hasil.prediksi}</strong>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Prediksi;
