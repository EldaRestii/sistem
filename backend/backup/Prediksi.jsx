import React, { useState } from "react";

const Prediksi = () => {
  const [komoditas, setKomoditas] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [rr, setRr] = useState("");
  const [ss, setSs] = useState("");
  const [cuaca, setCuaca] = useState("");
  const [hasil, setHasil] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!komoditas || !tanggal || !rr || !ss || !cuaca) {
      alert("Mohon lengkapi semua data input.");
      return;
    }

    try {
      console.log("Data yang dikirim:", { komoditas, tanggal, rr, ss, cuaca });
      const response = await fetch("http://127.0.0.1:5000/forecast", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ komoditas, tanggal, rr, ss, cuaca }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Error dari backend:", data.error);
        alert("Terjadi kesalahan: " + data.error);
        return;
      }

      setHasil(data);
    } catch (error) {
      console.error("Terjadi kesalahan:", error);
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
          Data <strong>Curah Hujan (RR)</strong> dan <strong>Penyinaran Matahari (SS)</strong> dapat dilihat melalui situs resmi{" "}
          <a
            href="https://www.bmkg.go.id"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-700 underline"
          >
            BMKG
          </a>.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Komoditas */}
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

          {/* Tanggal */}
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

          {/* Curah Hujan */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Curah Hujan (RR)
            </label>
            <input
              type="number"
              value={rr}
              onChange={(e) => setRr(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-600"
              placeholder="Masukkan nilai RR (mm)"
            />
          </div>

          {/* Penyinaran Matahari */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Penyinaran Matahari (SS)
            </label>
            <input
              type="number"
              value={ss}
              onChange={(e) => setSs(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-600"
              placeholder="Masukkan nilai SS (jam)"
            />
          </div>

          {/* Cuaca */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Kondisi Cuaca
            </label>
            <select
              value={cuaca}
              onChange={(e) => setCuaca(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-600"
            >
              <option value="">-- Pilih Cuaca --</option>
              <option value="Berawan">Berawan</option>
              <option value="Hujan">Hujan</option>
              <option value="Panas">Panas</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
          >
            Prediksi
          </button>
        </form>

        {/* Hasil Prediksi */}
        {hasil && hasil.forecast && (
          <div className="mt-6 p-4 bg-green-100 border border-green-300 rounded-md text-green-800">
            <p className="mb-2">
              Hasil prediksi harga <strong>{hasil.komoditas}</strong> hingga tanggal <strong>{tanggal}</strong>:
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
