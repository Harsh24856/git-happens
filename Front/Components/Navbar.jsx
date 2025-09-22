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
      <nav className="grid grid-cols-3 items-center px-8 shadow-md bg-white sticky top-0 z-50 h-18">
        {/* Brand (left) */}
        <div
    onClick={() => navigate("/")}
    className="flex items-center gap-2 justify-self-start cursor-pointer select-none"
  >
    <img
      src="/images/logo.svg"
      alt="Maatri Care logo"
      className="h-18 w-auto object-contain"  
    />
    <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-blue-600 bg-clip-text text-transparent">MaatriCare</span>
  </div>
  
        {/* Centered links (middle) */}
        <ul className="justify-self-center hidden lg:flex space-x-6 text-gray-700 font-medium">
          <li
            className="hover:text-pink-600 cursor-pointer transition-colors duration-200"
            onClick={() => navigate("/pre-peg")}
          >
            Pre-Delivery
          </li>
          <li
            className="hover:text-pink-600 cursor-pointer transition-colors duration-200"
            onClick={() => navigate("/post-del")}
          >
            Post-Delivery
          </li>
          <li
            className="hover:text-pink-600 cursor-pointer transition-colors duration-200"
            onClick={() => navigate("/field-guide")}
          >
            Field Guide
          </li>
          <li
            className="hover:text-pink-600 cursor-pointer transition-colors duration-200"
            onClick={() => navigate("/supervisor-dashboard")}
          >
            Supervisor
          </li>
        </ul>
  
        {/* Right side (profile / auth) */}
        <div className="justify-self-end flex items-center space-x-4">
          {user ? (
            <div className="relative">
              <button
                ref={btnRef}
                onClick={() => setOpen((o) => !o)}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-pink-200 bg-pink-50 hover:bg-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-500"
                aria-haspopup="menu"
                aria-expanded={open}
                aria-controls="profile-menu"
                title="Account"
              >
                {/* Profile icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-pink-700"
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
  className="px-5 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-md"
>
  Sign In
</button>
          )}
        </div>
      </nav>
    );
  }