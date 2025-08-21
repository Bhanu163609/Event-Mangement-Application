import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ openLogin, openRegister }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName");
  const userRole = localStorage.getItem("userRole")?.replace("ROLE_", "");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const linkClass =
    "px-3 py-1 rounded-md text-sm font-medium bg-gray-700 hover:bg-gray-600 text-white shadow transition duration-200";

  return (
    <nav className="bg-gray-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Brand */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold hover:text-gray-300">
              Event Management App
            </Link>
          </div>

          {/* Links */}
          <div className="flex items-center space-x-3">
            <Link to="/" className={linkClass}>
              Home
            </Link>
            <Link to="/events" className={linkClass}>
              Events
            </Link>

            {token && (userRole === "USER" || userRole === "ADMIN") && (
              <Link to="/tickets" className={linkClass}>
                Tickets
              </Link>
            )}

            {token && userRole === "ADMIN" && (
              <Link to="/analytics" className={linkClass}>
                Analytics
              </Link>
            )}

            {token ? (
              <>
                {/* Navigate to profile page */}
                <Link
                  to="/profile"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded shadow transition duration-200"
                >
                  Hi, {userName} ({userRole})
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded shadow transition duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button onClick={openLogin} className={linkClass}>
                  Login
                </button>
                <button onClick={openRegister} className={linkClass}>
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
