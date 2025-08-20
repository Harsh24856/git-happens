import { useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleSignOut = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md bg-white sticky top-0 z-50">
      {/* Logo / Brand */}
      <p
        onClick={() => navigate("/")}
        className="text-2xl font-bold text-blue-600 cursor-pointer"
      >
        🩺 Med-Connect
      </p>

      {/* Navigation Links */}
      <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
        <li className="hover:text-blue-600 cursor-pointer">Resume</li>
        <li className="hover:text-blue-600 cursor-pointer">Jobs</li>
        <li className="hover:text-blue-600 cursor-pointer">Resources</li>
        <li className="hover:text-blue-600 cursor-pointer">Messages</li>
      </ul>

      {/* Auth Buttons */}
      <div className="flex items-center space-x-4">
        {user ? (
          <>
            <span className="text-gray-600 hidden sm:inline">
              Welcome, <span className="font-semibold">{user.email}</span>
            </span>
            <button
              onClick={handleSignOut}
              className="px-5 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
            >
              Sign Out
            </button>
          </>
        ) : (
          <button
            onClick={() => navigate("/signin")}
            className="px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}
