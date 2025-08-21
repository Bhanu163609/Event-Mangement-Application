import { useEffect, useState } from "react";
import api from "../api/api";

export default function TicketList() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const role = localStorage.getItem("userRole")?.replace("ROLE_", "");
  const userId = localStorage.getItem("userId"); // needed to identify user's own tickets

  useEffect(() => {
    fetchTickets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchTickets = async () => {
    try {
      let res;
      if (role === "ADMIN") {
        res = await api.get("/tickets/all");
      } else if (role === "USER") {
        res = await api.get("/tickets/my-tickets");
      }

      setTickets(res.data || []);
    } catch (err) {
      console.error("Error fetching tickets:", err);
      alert("⚠️ Failed to load tickets (maybe not authorized).");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (ticketId) => {
    if (!window.confirm("Are you sure you want to cancel this ticket?")) return;

    try {
      await api.delete(`/tickets/${ticketId}`);
      alert("Ticket cancelled successfully");
      fetchTickets(); // refresh list
    } catch (err) {
      console.error("Cancellation failed:", err);
      alert("Failed to cancel ticket");
    }
  };

  if (loading)
    return <p className="p-6 text-white text-center">Loading tickets...</p>;

  return (
    <div
      className="min-h-screen p-6 bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://tse3.mm.bing.net/th/id/OIP.FcmNqy4Z1r1E09Cjl4V6lAHaE8?pid=Api&P=0&h=180')",
      }}
    >
      <h2 className="text-3xl font-bold mb-6">
        {role === "ADMIN" ? "All Tickets" : "My Tickets"}
      </h2>

      {tickets.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="p-4 border border-white rounded shadow bg-black bg-opacity-50"
            >
              <h3 className="font-semibold text-xl mb-2">🎫 Ticket #{ticket.id}</h3>
              <p>
                📌 Event: <b>{ticket.eventName || ticket.eventId}</b>
              </p>
              <p>💲 Price: {ticket.eventPrice ?? ticket.price}</p>
              <p>
                📅 Event Date:{" "}
                {ticket.eventDate
                  ? new Date(ticket.eventDate).toLocaleDateString()
                  : "-"}
              </p>
              <p>
                🕒 Purchased:{" "}
                {ticket.purchaseDate
                  ? new Date(ticket.purchaseDate).toLocaleString()
                  : "-"}
              </p>
              <p>
                👤 Booked By:{" "}
                {role === "ADMIN"
                  ? ticket.userEmail || ticket.userName || ticket.userId
                  : "You"}
              </p>

              {(role === "ADMIN" || ticket.userId === userId) && (
                <button
                  onClick={() => handleCancel(ticket.id)}
                  className="mt-2 bg-red-500 px-3 py-1 rounded hover:bg-red-600"
                >
                  Cancel
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
