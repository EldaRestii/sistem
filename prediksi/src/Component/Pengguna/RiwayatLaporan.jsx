import { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

export default function RiwayatLaporan() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "harga_sayur"), orderBy("tanggal", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setData(docs);
    });

    return () => unsubscribe();
  }, []);

  const formatTanggal = (tgl) => {
    if (!tgl || typeof tgl !== "string") return "-";
    const [tahun, bulan, hari] = tgl.split("-");
    return `${hari}-${bulan}-${tahun}`;
  };

  const safeValue = (val, unit = "") =>
    val !== undefined && val !== "" ? `${val}${unit}` : "-";

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6 bg-white shadow-md rounded-xl">
      <h2 className="text-2xl font-bold text-center mb-6">📋 Riwayat Laporan Harga Sayuran</h2>

      {data.length === 0 ? (
        <p className="text-center text-gray-500">Belum ada data.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse border border-gray-200 text-sm md:text-base">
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
              {data.map((item, index) => (
                <tr key={item.id} className="text-center hover:bg-green-50">
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{item.komoditas}</td>
                  <td className="border px-4 py-2">
                    Rp {Number(item.harga).toLocaleString("id-ID")}
                  </td>
                  <td className="border px-4 py-2">{formatTanggal(item.tanggal)}</td>
                  <td className="border px-4 py-2">{safeValue(item.rr, " mm")}</td>
                  <td className="border px-4 py-2">{safeValue(item.ss, " jam")}</td>
                  <td className="border px-4 py-2">{item.cuaca || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
