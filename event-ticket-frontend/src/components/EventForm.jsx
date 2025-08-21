import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

export default function EventForm() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    date: "",
    location: "",
    ticketPrice: "",
    capacity: "",
  });
  const [loading, setLoading] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();
  const role = localStorage.getItem("userRole")?.replace("ROLE_", "");

  useEffect(() => {
    if (id) fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/events/${id}`);
      setForm({
        name: res.data.name || "",
        description: res.data.description || "",
        date: res.data.date || "",
        location: res.data.location || "",
        ticketPrice: res.data.ticketPrice || "",
        capacity: res.data.capacity || "",
      });
    } catch (err) {
      console.error("Failed to load event:", err);
      alert("Could not load event data");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await api.put(`/events/${id}`, form);
        alert("Event updated successfully!");
      } else {
        await api.post("/events", form);
        alert("Event created successfully!");
      }
      navigate("/events");
    } catch (err) {
      console.error("Save failed:", err);
      alert("Failed to save event");
    }
  };

  if (role !== "ADMIN") {
    return <p className="p-6 text-red-500">Access denied. Admins only.</p>;
  }

  return (
    <div
      className="flex justify-center items-center p-6 min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://45706147.fs1.hubspotusercontent-na1.net/hubfs/45706147/_0043_corporate-event-management-software.jpg')",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="p-6 rounded-2xl shadow-xl bg-white/40 backdrop-blur-md border border-white/40 w-full max-w-lg"
      >
        <h2 className="text-xl font-bold mb-4 text-black">
          {id ? "Edit Event" : "Create Event"}
        </h2>

        {loading ? (
          <p className="text-black">Loading event...</p>
        ) : (
          <>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Event Name"
              className="w-full mb-3 p-2 border border-black rounded bg-white/10 text-black placeholder-black focus:outline-black focus:ring-1 focus:ring-black"
              required
            />
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Event Description"
              className="w-full mb-3 p-2 border border-black rounded bg-white/10 text-black placeholder-black focus:outline-black focus:ring-1 focus:ring-black"
              required
            />
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full mb-3 p-2 border border-black rounded bg-white/10 text-black placeholder-black focus:outline-black focus:ring-1 focus:ring-black"
              required
            />
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Location"
              className="w-full mb-3 p-2 border border-black rounded bg-white/10 text-black placeholder-black focus:outline-black focus:ring-1 focus:ring-black"
              required
            />
            <input
              type="number"
              name="ticketPrice"
              value={form.ticketPrice}
              onChange={handleChange}
              placeholder="Ticket Price"
              className="w-full mb-3 p-2 border border-black rounded bg-white/10 text-black placeholder-black focus:outline-black focus:ring-1 focus:ring-black"
              required
            />
            <input
              type="number"
              name="capacity"
              value={form.capacity}
              onChange={handleChange}
              placeholder="Capacity"
              className="w-full mb-3 p-2 border border-black rounded bg-white/10 text-black placeholder-black focus:outline-black focus:ring-1 focus:ring-black"
              required
            />

            <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
              {id ? "Update Event" : "Create Event"}
            </button>
          </>
        )}
      </form>
    </div>
  );
}  