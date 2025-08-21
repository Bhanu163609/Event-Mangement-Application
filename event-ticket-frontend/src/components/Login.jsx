import { useState } from "react";
import api from "../api/api";

export default function Login({ onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/users/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userName", res.data.name);
      localStorage.setItem("userRole", res.data.role);
      alert(res.data.message || "Login successful!");
      onClose?.();
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Invalid credentials. Please try again.");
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

        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <form onSubmit={handleSubmit} className="flex flex-col">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-3 p-2 border border-white rounded bg-transparent text-white placeholder-gray-300"
            required
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mb-3 p-2 border border-white rounded bg-transparent text-white placeholder-gray-300"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-200 hover:text-white"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 mt-2">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
