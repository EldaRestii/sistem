import { useEffect, useState } from 'react';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

function DaftarLaporan() {
  const [laporan, setLaporan] = useState([]);

  useEffect(() => {
    const fetchLaporan = async () => {
      const firestore = getFirestore();
      const querySnapshot = await getDocs(collection(firestore, 'laporan'));
      const items = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setLaporan(items);
    };
    fetchLaporan();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-3">Laporan Dokumen Petani</h2>
      <ul>
        {laporan.map(l => (
          <li key={l.id} className="border-b py-2">
            <p><strong>Nama File:</strong> {l.fileName}</p>
            <p><strong>Waktu:</strong> {l.timestamp?.toDate().toLocaleString()}</p>
            <a href={l.fileUrl} target="_blank" className="text-blue-600 underline">Lihat Dokumen</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DaftarLaporan;
