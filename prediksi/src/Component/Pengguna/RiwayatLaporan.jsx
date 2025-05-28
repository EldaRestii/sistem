import React, { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase";

const RiwayatLaporan = () => {
  const [dokumen, setDokumen] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const q = query(collection(db, "dokumenHarga"), orderBy("uploadedAt", "desc"));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setDokumen(data);
    };

    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4 text-green-700">Riwayat Dokumen Harga</h2>
      {dokumen.length === 0 ? (
        <p>Belum ada dokumen yang diunggah.</p>
      ) : (
        <ul className="space-y-4">
          {dokumen.map((item) => (
            <li key={item.id} className="border p-4 rounded shadow bg-white">
              <p className="font-semibold">{item.fileName}</p>
              <a
                href={item.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                Lihat / Unduh Dokumen
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RiwayatLaporan;
