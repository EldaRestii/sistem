import { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function DokumenHarga() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    const q = query(collection(db, "harga_sayur"), orderBy("tanggal", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const hasil = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setData(hasil);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let hasil = data;

    if (search.trim()) {
      hasil = hasil.filter((item) =>
        item.komoditas.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (startDate) {
      hasil = hasil.filter((item) => item.tanggal >= startDate);
    }
    if (endDate) {
      hasil = hasil.filter((item) => item.tanggal <= endDate);
    }

    setFiltered(hasil);
  }, [data, search, startDate, endDate]);

  const formatTanggal = (tanggal) => {
    if (!tanggal || typeof tanggal !== "string") return "-";
    const [y, m, d] = tanggal.split("-");
    return `${d}-${m}-${y}`;
  };

  const exportToExcel = () => {
    const exportData = filtered.map(({ komoditas, harga, tanggal, rr, ss, cuaca }) => ({
      Komoditas: komoditas,
      Harga: harga,
      Tanggal: formatTanggal(tanggal),
      "Curah Hujan (RR)": rr ?? "-",
      "Penyinaran (SS)": ss ?? "-",
      Cuaca: cuaca ?? "-",
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "HargaSayur");

    const wbout = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([wbout], { type: "application/octet-stream" });
    saveAs(blob, "Data_Harga_Sayur.xlsx");
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold text-center mb-6">📄 Dokumen Harga Sayuran</h2>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Cari Komoditas..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border px-3 py-2 rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <button
          onClick={exportToExcel}
          className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 transition"
        >
          Export to Excel
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500">Tidak ada data sesuai filter.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border border-gray-300 text-sm">
            <thead className="bg-green-100">
              <tr>
                <th className="border px-4 py-2">No</th>
                <th className="border px-4 py-2">Komoditas</th>
                <th className="border px-4 py-2">Harga</th>
                <th className="border px-4 py-2">Tanggal</th>
                <th className="border px-4 py-2">RR (mm)</th>
                <th className="border px-4 py-2">SS (jam)</th>
                <th className="border px-4 py-2">Cuaca</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, index) => (
                <tr key={item.id} className="text-center hover:bg-green-50">
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{item.komoditas}</td>
                  <td className="border px-4 py-2">
                    Rp {Number(item.harga).toLocaleString("id-ID")}
                  </td>
                  <td className="border px-4 py-2">{formatTanggal(item.tanggal)}</td>
                  <td className="border px-4 py-2">{item.rr ?? "-"}</td>
                  <td className="border px-4 py-2">{item.ss ?? "-"}</td>
                  <td className="border px-4 py-2">{item.cuaca ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
