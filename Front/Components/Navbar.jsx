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
      <nav className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Brand (left) */}
            <div
              onClick={() => navigate("/")}
              className="flex items-center gap-3 cursor-pointer select-none group"
            >
              <div className="relative">
                <img
                  src="/images/logo.svg"
                  alt="Maatri Care logo"
                  className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
                />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-500 to-orange-500 bg-clip-text text-transparent">
                मातृCare
              </span>
            </div>
            
            {/* Centered links (middle) - Desktop */}
            <div className="hidden lg:flex items-center space-x-8">
              <button
                onClick={() => navigate("/pre-peg")}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 relative group"
              >
                Pre-Delivery
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => navigate("/post-del")}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors duration-200 relative group"
              >
                Post-Delivery
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all duration-200 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => navigate("/field-guide")}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 relative group"
              >
                Field Guide
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => navigate("/feed")}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors duration-200 relative group"
              >
                Health Feed
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all duration-200 group-hover:w-full"></span>
              </button>
            </div>
            
            {/* Right side (profile / auth) */}
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="relative">
                  <button
                    ref={btnRef}
                    onClick={() => setOpen((o) => !o)}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-50 to-orange-50 hover:from-green-100 hover:to-orange-100 transition-all duration-200 border border-green-200"
                    aria-haspopup="menu"
                    aria-expanded={open}
                    aria-controls="profile-menu"
                    title="Account"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-orange-500 flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                      </span>
                    </div>
                    <span className="text-gray-700 font-medium hidden sm:block">
                      {user.name || 'User'}
                    </span>
                    <svg
                      className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {open && (
                    <div
                      id="profile-menu"
                      ref={menuRef}
                      role="menu"
                      className="absolute right-0 mt-2 w-64 rounded-2xl border border-gray-200 bg-white shadow-xl overflow-hidden z-50"
                    >
                      <div className="p-4 border-b border-gray-100">
                        <p className="font-semibold text-gray-900">{user.name || 'User'}</p>
                        <p className="text-sm text-gray-500">{user.email || 'user@example.com'}</p>
                      </div>
                      
                      <div className="py-2">
                        <button
                          role="menuitem"
                          onClick={() => {
                            setOpen(false);
                            navigate("/supervisor-dashboard");
                          }}
                          className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          Dashboard
                        </button>
                        
                        <button
                          role="menuitem"
                          onClick={() => {
                            setOpen(false);
                            handleSignOut();
                          }}
                          className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                          </svg>
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => navigate("/signin")}
                    className="px-6 py-2 text-gray-700 font-medium hover:text-green-600 transition-colors duration-200"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => navigate("/signup")}
                    className="px-6 py-2 bg-gradient-to-r from-green-500 to-orange-500 text-white rounded-full font-medium hover:from-green-600 hover:to-orange-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    Get Started
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    );
  }