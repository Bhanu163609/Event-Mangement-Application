export default function HomePage() {
  const userName = localStorage.getItem("userName");
  const role = localStorage.getItem("userRole")?.replace("ROLE_", "");

  return (
    <div
      className="h-screen w-screen flex justify-center items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://static.vecteezy.com/system/resources/previews/013/030/752/large_2x/event-management-concept-event-management-flowchart-event-management-related-items-mixed-media-business-photo.jpg')"
      }}
    >
      <div className="text-center bg-black/50 p-6 rounded text-white">
        <h1 className="text-4xl font-bold mb-4">
          Welcome {userName ? userName : "to Event Ticket App"}
        </h1>
        <p className="text-xl mb-6">
          {role === "ADMIN"
            ? "Manage your events and tickets"
            : "Book tickets and enjoy shows!"}
        </p>
      </div>
    </div>
  );
}
