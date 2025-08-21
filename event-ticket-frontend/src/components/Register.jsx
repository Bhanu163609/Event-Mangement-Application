import { useState } from "react";
import api from "../api/api";

export default function Register({ onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/users/register", {
        name,
        email,
        password,
        role,
      });
      alert(res.data.message || "Registered successfully!");
      onClose?.();
    } catch (err) {
      console.error(err);
      alert("Registration failed.");
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/40">
      <div className="relative w-full max-w-sm bg-white/20 backdrop-blur-md p-6 rounded-lg shadow-lg text-white">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-200 hover:text-white font-bold"
        >
          X
        </button>

        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

        <form onSubmit={handleSubmit} className="flex flex-col">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mb-3 p-2 border border-white rounded bg-transparent text-white placeholder-gray-300"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-3 p-2 border border-white rounded bg-transparent text-white placeholder-gray-300"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-3 p-2 border border-white rounded bg-transparent text-white placeholder-gray-300"
            required
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full mb-3 p-2 border border-white rounded bg-transparent text-white"
          >
            <option value="USER" className="text-black">User</option>
            <option value="ADMIN" className="text-black">Admin</option>
          </select>

          <button className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 mt-2">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
