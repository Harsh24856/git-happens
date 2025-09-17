import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  const handleSignOut = () => {
    setUser(null);
    navigate("/");
  };

  // Close menu on click-outside or Esc
  useEffect(() => {
    const onDocClick = (e) => {
      if (
        open &&
        menuRef.current &&
        btnRef.current &&
        !menuRef.current.contains(e.target) &&
        !btnRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    const onEsc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  return (
    <nav className="grid grid-cols-3 items-center px-8 py-4 shadow-md bg-white sticky top-0 z-50">
      {/* Brand (left) */}
      <p
        onClick={() => navigate("/")}
        className="justify-self-start text-2xl font-bold text-orange-600 cursor-pointer select-none"
      >
        🩺 Maatri Care
      </p>

      {/* Centered links (middle) */}
      <ul className="justify-self-center hidden md:flex space-x-8 text-gray-700 font-medium">
        <li
          className="hover:text-orange-600 cursor-pointer"
          onClick={() => navigate("/edit-resume")}
        >
          A
        </li>
        <li
          className="hover:text-orange-600 cursor-pointer"
          onClick={() => navigate("/jobs")}
        >
          B
        </li>
        <li
          className="hover:text-orange-600 cursor-pointer"
          onClick={() => navigate("/feed")}
        >
          Feed
        </li>
        <li
          className="hover:text-orange-600 cursor-pointer"
          onClick={() => navigate("/messages")}
        >
          Messages
        </li>
      </ul>

      {/* Right side (profile / auth) */}
      <div className="justify-self-end flex items-center space-x-4">
        {user ? (
          <div className="relative">
            <button
              ref={btnRef}
              onClick={() => setOpen((o) => !o)}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-orange-200 bg-orange-50 hover:bg-orange-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
              aria-haspopup="menu"
              aria-expanded={open}
              aria-controls="profile-menu"
              title="Account"
            >
              {/* Profile icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-orange-700"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M20 21a8 8 0 0 0-16 0" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>

            {open && (
              <div
                id="profile-menu"
                ref={menuRef}
                role="menu"
                className="absolute right-0 mt-2 w-56 rounded-xl border border-gray-200 bg-white shadow-lg overflow-hidden"
              >
                {/* Dashboard */}
                <button
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    navigate("/user-dashboard");
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-gray-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M3 13h8V3H3zM13 21h8v-8h-8zM13 3h8v6h-8zM3 21h8v-6H3z" />
                  </svg>
                  Dashboard
                </button>

                {/* Edit Resume */}
                <button
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    navigate("/edit-resume");
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-gray-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4 12.5-12.5z" />
                  </svg>
                  Edit Resume
                </button>

                {/* Apply Status */}
                <button
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    navigate("/applications");
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-gray-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M3 7h18" />
                    <path d="M3 12h18" />
                    <path d="M3 17h18" />
                    <path d="M7 7v10" />
                  </svg>
                  Apply Status
                </button>

                <div className="h-px bg-gray-200" />

                {/* Log Out */}
                <button
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    handleSignOut();
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <path d="M16 17l5-5-5-5" />
                    <path d="M21 12H9" />
                  </svg>
                  Log Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => navigate("/signin")}
            className="px-5 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-700 transition"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}
