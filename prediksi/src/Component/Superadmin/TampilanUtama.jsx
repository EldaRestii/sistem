import React from "react";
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

function TampilanUtama() {
  const cardData = [
    {
      title: "Harga Tertinggi",
      value: "Rp 45.000",
      description: "Cabai Merah",
      icon: <FaChartLine />,
      bg: "from-pink-400 to-orange-300",
      trend: "Naik 10%",
    },
    {
      title: "Harga Terendah",
      value: "Rp 8.000",
      description: "Tomat",
      icon: <FaBookmark />,
      bg: "from-blue-400 to-blue-500",
      trend: "Turun 5%",
    },
    {
      title: "Rata-rata Harga",
      value: "Rp 22.000",
      description: "Minggu ini",
      icon: <FaMapMarkerAlt />,
      bg: "from-green-400 to-teal-400",
      trend: "Stabil",
    },
  ];

  // Dummy data grafik harga harian
  const dataHarga = [
    { tanggal: "Senin", harga: 22000 },
    { tanggal: "Selasa", harga: 23000 },
    { tanggal: "Rabu", harga: 25000 },
    { tanggal: "Kamis", harga: 24000 },
    { tanggal: "Jumat", harga: 26000 },
    { tanggal: "Sabtu", harga: 27000 },
    { tanggal: "Minggu", harga: 26500 },
  ];

  return (
    <div className="p-6 min-h-screen bg-purple-50">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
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

      {/* Grafik Harga Sayuran Mingguan */}
      <div className="mt-10 bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          Grafik Harga Rata-rata Sayuran (Mingguan)
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dataHarga} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="tanggal" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="harga"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default TampilanUtama;
