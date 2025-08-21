import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

export default function TicketPurchase() {
  const { id } = useParams(); // eventId
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const res = await api.get(`/events/${id}`);
      setEvent(res.data);
    } catch (err) {
      console.error("Failed to load event:", err);
      alert("Event not found");
      navigate("/events");
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async () => {
    try {
      await api.post(`/tickets/purchase?eventId=${id}`);
      alert("🎟️ Ticket booked successfully!");
      navigate("/tickets");
    } catch (err) {
      console.error("Purchase failed:", err);
      alert(err.response?.data || "Failed to purchase ticket.");
    }
  };

  if (loading) return <p className="p-6">Loading event...</p>;

  if (!event) return <p className="p-6 text-red-500">Event not found</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Purchase Ticket</h2>
      <div className="p-4 border rounded shadow max-w-md">
        <h3 className="font-semibold text-lg">{event.name}</h3>
        <p>{event.description}</p>
        <p className="text-sm text-gray-600">
          📍 {event.location} | 📅 {event.date}
        </p>
        <p className="mt-2 font-bold">💲 {event.ticketPrice}</p>
        <p>
          Capacity: {event.capacity} | Sold: {event.ticketsSold}
        </p>

        <button
          onClick={handlePurchase}
          className="mt-4 w-full bg-green-600 text-white p-2 rounded"
        >
          Confirm Purchase
        </button>
      </div>
    </div>
  );
}
