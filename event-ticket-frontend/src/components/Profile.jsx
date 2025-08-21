import { useEffect, useState } from "react";
import api from "../api/api";

export default function Profile() {
  const [users, setUsers] = useState([]);
  const role = (localStorage.getItem("role") || "").trim().toUpperCase();

  useEffect(() => {
    fetchUsers();
  }, [role]);

  const fetchUsers = async () => {
    try {
      let res;
      if (role === "ADMIN") {
        res = await api.get("/users");
        setUsers(res.data);
      } else {
        res = await api.get("/users/me");
        setUsers([res.data]);
      }
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const handleDelete = async (email) => {
    if (!window.confirm("Are you sure you want to delete this account?")) return;

    try {
      if (role === "ADMIN") {
        await api.delete(`/users/${email}`);
        alert("User deleted successfully");
        fetchUsers(); // refresh list
      } else {
        await api.delete(`/users/me`);
        alert("Your account has been deleted");
        localStorage.clear();
        window.location.href = "/"; // redirect to login/home
      }
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete account");
    }
  };

  return (
    <div
      className="p-6 min-h-screen bg-cover bg-center flex justify-center items-center"
      style={{
        backgroundImage:
          "url('https://tse1.mm.bing.net/th/id/OIP.8y9XqbpsEGSuHms9PoZ2-AHaHa?pid=Api&P=0&h=180')",
      }}
    >
      <div className="p-6 rounded-2xl shadow-xl bg-white/20 backdrop-blur-md border border-white/30 w-full max-w-3xl">
        <h2 className="text-xl font-bold mb-4 text-center text-white drop-shadow">
          Profile
        </h2>
        <table className="table-auto w-full border-collapse border border-white/40 text-white">
          <thead className="bg-white/20">
            <tr>
              <th className="border border-white/40 p-2">Name</th>
              <th className="border border-white/40 p-2">Email</th>
              <th className="border border-white/40 p-2">Role</th>
              <th className="border border-white/40 p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr key={i} className="hover:bg-white/10">
                <td className="border border-white/40 p-2">{user?.name}</td>
                <td className="border border-white/40 p-2">{user?.email}</td>
                <td className="border border-white/40 p-2">{user?.role}</td>
                <td className="border border-white/40 p-2 text-center">
                  <button
                    onClick={() => handleDelete(user.email)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
