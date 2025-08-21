import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const role = localStorage.getItem("userRole")?.replace("ROLE_", "");
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await api.get("/events");
      setEvents(res.data);
    } catch (err) {
      console.error("Error fetching events:", err.response?.data || err.message);
      alert("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await api.delete(`/events/${id}`);
      alert("Event deleted successfully");
      fetchEvents();
    } catch (err) {
      console.error("Delete failed:", err.response?.data || err.message);
      alert("Failed to delete event");
    }
  };

  const handleBookTicket = async (eventId) => {
    try {
      const res = await api.post(`/tickets/purchase?eventId=${eventId}`);
      alert("Ticket booked successfully!");
      console.log("Ticket:", res.data);
    } catch (err) {
      console.error("Booking failed:", err.response?.data || err.message);
      alert("Failed to book ticket. Maybe sold out or unauthorized?");
    }
  };

  if (loading)
    return <p className="p-6 text-white text-center">Loading events...</p>;

  return (
    <div
      className="min-h-screen p-6 bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://45706147.fs1.hubspotusercontent-na1.net/hubfs/45706147/_0043_corporate-event-management-software.jpg')",
      }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Events</h2>
        {role === "ADMIN" && (
          <button
            onClick={() => navigate("/events/create")}
            className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
          >
            + Add Event
          </button>
        )}
      </div>

      {events.length === 0 ? (
        <p className="text-white">No events available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="p-4 border border-white rounded shadow bg-black bg-opacity-30 "
            >
              <h3 className="font-semibold text-xl">{event.name}</h3>
              <p className="mb-2">{event.description}</p>
              <p className="text-sm text-gray-200">
                📍 {event.location} | 📅 {event.date}
              </p>
              <p className="mt-2 font-bold">💲 {event.ticketPrice}</p>
              <p>
                Capacity: {event.capacity} | Sold: {event.ticketsSold}
              </p>

              <div className="mt-3 space-x-2">
                {role === "USER" && (
                  <button
                    onClick={() => handleBookTicket(event.id)}
                    className="bg-green-600 px-3 py-1 rounded hover:bg-green-700"
                  >
                    Book Ticket
                  </button>
                )}

                {role === "ADMIN" && (
                  <>
                    <button
                      onClick={() => navigate(`/events/edit/${event.id}`)}
                      className="bg-yellow-500 px-3 py-1 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(event.id)}
                      className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleBookTicket(event.id)}
                      className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
                    >
                      Book Ticket
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

