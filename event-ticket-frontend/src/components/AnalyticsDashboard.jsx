import { useEffect, useState } from "react";
import api from "../api/api";

export default function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState({
    totalEvents: 0,
    totalTicketsSold: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await api.get("/analytics"); // backend endpoint
      setAnalytics(res.data);
    } catch (err) {
      console.error("Failed to fetch analytics:", err);
      alert("Unable to load analytics data");
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return <p className="p-6 text-white text-center">Loading analytics...</p>;

  return (
    <div
      className="min-h-screen p-6 bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://1daokei3purcj.wpcdn.shift8cdn.com/wp-content/uploads/2019/01/EATech-Logo-wide_full.png')",
      }}
    >
      <h2 className="text-3xl font-bold mb-6 text-center">Event Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 border border-white rounded shadow bg-black bg-opacity-50 text-center">
          <h3 className="text-lg font-semibold">Total Events</h3>
          <p className="text-2xl">{analytics.totalEvents}</p>
        </div>
        <div className="p-6 border border-white rounded shadow bg-black bg-opacity-50 text-center">
          <h3 className="text-lg font-semibold">Tickets Sold</h3>
          <p className="text-2xl">{analytics.totalTicketsSold}</p>
        </div>
        <div className="p-6 border border-white rounded shadow bg-black bg-opacity-50 text-center">
          <h3 className="text-lg font-semibold">Total Revenue</h3>
          <p className="text-2xl">💲 {analytics.totalRevenue}</p>
        </div>
      </div>
    </div>
  );
}
