import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();   // ✅ hooks must be inside the component

  return (
    <div className="nav-bar">
      {/* Logo / Brand */}
      <p className="logo">🩺 Med-Connect</p>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li>Search</li>
        <li>Jobs</li>
        <li>Resources</li>
        <li>Messages</li>
      </ul>

      {/* Auth Button */}
      <div className="auth-buttons">
        <button 
          onClick={() => navigate("/signin")} 
          className="sign-in"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}
