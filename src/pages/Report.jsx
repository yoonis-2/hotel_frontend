import axios from "axios";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function Report() {
  const [roomData, setRoomData] = useState([]);
  const [newsData, setNewsData] = useState([]);

  const fetchData = async () => {
    try {
      // ✅ Halkan waxaad soo qaadaysaa xogta rooms
      const resRooms = await axios.get("http://localhost:5000/read/product");
      setRoomData(resRooms.data);

      // ✅ Halkan waxaad soo qaadaysaa xogta news
      const resNews = await axios.get("http://localhost:5000/read/New");
      setNewsData(resNews.data);
    } catch (err) {
      console.error("Error fetching:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Sample: waxaan sameyn doonaa taariikh + tirada
  // Halkan waxaad ku hagaajin kartaa in xogta ka timaado DB uu leeyahay "createdAt" si loo isticmaalo taariikhaha
  const chartData = [
    { date: "06/07", Rooms: 10, News: 3 },
    { date: "07/07", Rooms: 25, News: 5 },
    { date: "08/07", Rooms: 20, News: 7 },
    { date: "09/07", Rooms: 28, News: 4 },
    { date: "10/07", Rooms: 15, News: 6 },
    { date: "11/07", Rooms: 22, News: 8 },
    { date: "12/07", Rooms: 40, News: 9 },
  ];

  return (
    <div className="bg-gray-900 text-white p-6 rounded-xl shadow-md max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-semibold mb-4">Rooms & News Overview</h2>

      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="date" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip contentStyle={{ backgroundColor: "#1f2937", border: "none" }} />
          <Legend />

          {/* ✅ Rooms Line */}
          <Line type="monotone" dataKey="Rooms" stroke="#22c55e" strokeWidth={3} />

          {/* ✅ News Line */}
          <Line type="monotone" dataKey="News" stroke="#3b82f6" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Report;
