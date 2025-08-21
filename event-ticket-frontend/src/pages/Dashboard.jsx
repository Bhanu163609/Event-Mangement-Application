import EventForm from "../components/EventForm";
import TicketList from "../components/TicketList";

function Dashboard() {
  const userName = localStorage.getItem("userName");
  const role = localStorage.getItem("userRole"); // ✅ corrected key

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Welcome, {userName || "User"}! 🎉
      </h1>

      {role === "ADMIN" ? (
        <EventForm />
      ) : (
        <TicketList />
      )}
    </div>
  );
}

export default Dashboard;
