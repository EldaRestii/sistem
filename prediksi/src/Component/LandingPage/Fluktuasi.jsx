import React, { useEffect, useState } from "react";
import { FaChartLine, FaBookmark, FaMapMarkerAlt } from "react-icons/fa";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { db } from "../../firebase";
import { collection, query, onSnapshot, orderBy } from "firebase/firestore";

function Fluktuasi() {
  const [dataHarga, setDataHarga] = useState([]);
  const [statistik, setStatistik] = useState({
    tertinggi: null,
    terendah: null,
    rataRata: null,
  });
  const [komoditasList, setKomoditasList] = useState([]);
  const [selectedKomoditas, setSelectedKomoditas] = useState("");

  useEffect(() => {
    const q = query(collection(db, "harga_sayur"), orderBy("tanggal"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allData = snapshot.docs.map((doc) => ({
        ...doc.data(),
        harga: Number(doc.data().harga),
        tanggal: doc.data().tanggal,
        komoditas: doc.data().komoditas,
      }));

      const uniqueKomoditas = [...new Set(allData.map((d) => d.komoditas))];
      setKomoditasList(uniqueKomoditas);

      const filteredData = selectedKomoditas
        ? allData.filter((d) => d.komoditas === selectedKomoditas)
        : allData;

      if (filteredData.length === 0) {
        setDataHarga([]);
        setStatistik({ tertinggi: null, terendah: null, rataRata: null });
        return;
      }

      const hargaArray = filteredData.map((d) => d.harga);
      const maxData = filteredData.reduce((prev, curr) =>
        curr.harga > prev.harga ? curr : prev
      );
      const minData = filteredData.reduce((prev, curr) =>
        curr.harga < prev.harga ? curr : prev
      );
      const avg = hargaArray.reduce((acc, val) => acc + val, 0) / hargaArray.length;

      setStatistik({
        tertinggi: { komoditas: maxData.komoditas, harga: maxData.harga },
        terendah: { komoditas: minData.komoditas, harga: minData.harga },
        rataRata: avg,
      });

      // Struktur data untuk grafik
      const grouped = {};
      filteredData.forEach(({ tanggal, harga, komoditas }) => {
        if (!grouped[tanggal]) grouped[tanggal] = { tanggal };
        if (!grouped[tanggal][komoditas]) grouped[tanggal][komoditas] = [];
        grouped[tanggal][komoditas].push(harga);
      });

      const grafik = Object.entries(grouped)
        .slice(-7)
        .map(([tanggal, data]) => {
          const entry = { tanggal };
          uniqueKomoditas.forEach((komoditas) => {
            if (data[komoditas]) {
              const total = data[komoditas].reduce((a, b) => a + b, 0);
              entry[komoditas] = total / data[komoditas].length;
            }
          });
          return entry;
        });

      setDataHarga(grafik);
    });

    return () => unsubscribe();
  }, [selectedKomoditas]);

  const cardData = [
    {
      title: "Harga Tertinggi",
      value: statistik.tertinggi
        ? `Rp ${statistik.tertinggi.harga.toLocaleString("id-ID")}`
        : "-",
      description: statistik.tertinggi?.komoditas || "-",
      icon: <FaChartLine />,
      bg: "from-pink-400 to-orange-300",
      trend: "Naik",
    },
    {
      title: "Harga Terendah",
      value: statistik.terendah
        ? `Rp ${statistik.terendah.harga.toLocaleString("id-ID")}`
        : "-",
      description: statistik.terendah?.komoditas || "-",
      icon: <FaBookmark />,
      bg: "from-blue-400 to-blue-500",
      trend: "Turun",
    },
    {
      title: "Rata-rata Harga",
      value: statistik.rataRata
        ? `Rp ${Math.round(statistik.rataRata).toLocaleString("id-ID")}`
        : "-",
      description: selectedKomoditas || "Semua Komoditas",
      icon: <FaMapMarkerAlt />,
      bg: "from-green-400 to-teal-400",
      trend: "Stabil",
    },
  ];

  const colors = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#6366f1", "#8b5cf6", "#14b8a6"];

  return (
    <div className="p-6 min-h-screen bg-purple-50">
      <h1 className="text-2xl font-bold mb-6">Fluktuasi Harga Sayur</h1>

      {/* Filter Komoditas */}
      <div className="mb-6">
        <label className="block mb-2 text-sm font-medium text-gray-700">
          Filter Komoditas:
        </label>
        <select
          value={selectedKomoditas}
          onChange={(e) => setSelectedKomoditas(e.target.value)}
          className="border border-gray-300 rounded px-4 py-2 w-full sm:w-64"
        >
          <option value="">Semua Komoditas</option>
          {komoditasList.map((komoditas, index) => (
            <option key={index} value={komoditas}>
              {komoditas}
            </option>
          ))}
        </select>
      </div>

      {/* Kartu Ringkasan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cardData.map((card, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${card.bg} text-white p-6 rounded-xl shadow-lg relative overflow-hidden`}
          >
            <div className="absolute right-3 top-3 text-white text-xl opacity-30">
              {card.icon}
            </div>
            <h2 className="text-lg font-medium mb-2">{card.title}</h2>
            <p className="text-2xl font-bold">{card.value}</p>
            <p className="text-sm opacity-90">{card.description}</p>
            <p className="text-sm mt-2">{card.trend}</p>
          </div>
        ))}
      </div>

      {/* Grafik Harga */}
      <div className="mt-10 bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          Grafik Harga 
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dataHarga} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="tanggal" />
            <YAxis
              tickFormatter={(value) =>
              `Rp. ${value.toLocaleString("id-ID").padStart(8, " ")}`
}
            />
            <Tooltip
              formatter={(value, name) => [`Rp ${value.toLocaleString("id-ID")}`, name]}
              labelFormatter={(label) => `Tanggal: ${label}`}
            />
            {selectedKomoditas ? (
              <Line
                key={selectedKomoditas}
                type="monotone"
                dataKey={selectedKomoditas}
                stroke="#10b981"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            ) : (
              komoditasList.map((komoditas, index) => (
                <Line
                  key={komoditas}
                  type="monotone"
                  dataKey={komoditas}
                  stroke={colors[index % colors.length]}
                  strokeWidth={2}
                  dot={false}
                />
              ))
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Fluktuasi;
