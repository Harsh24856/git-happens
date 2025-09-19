import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-blue-400 bg-clip-text text-transparent">
                MaatriCare
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering mothers with AI-driven health insights and comprehensive care throughout their journey.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button 
                  onClick={() => navigate("/pre-peg")}
                  className="hover:text-pink-400 transition-colors duration-200"
                >
                  Pre-Pregnancy Planning
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigate("/pregnancy-tracker")}
                  className="hover:text-pink-400 transition-colors duration-200"
                >
                  Pregnancy Tracking
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigate("/post-del")}
                  className="hover:text-pink-400 transition-colors duration-200"
                >
                  Post-Delivery Support
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigate("/emergency-resources")}
                  className="hover:text-pink-400 transition-colors duration-200"
                >
                  Emergency Resources
                </button>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button 
                  onClick={() => navigate("/health-library")}
                  className="hover:text-pink-400 transition-colors duration-200"
                >
                  Health Library
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigate("/community-hub")}
                  className="hover:text-pink-400 transition-colors duration-200"
                >
                  Community Hub
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigate("/health-analytics")}
                  className="hover:text-pink-400 transition-colors duration-200"
                >
                  Health Analytics
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigate("/feed")}
                  className="hover:text-pink-400 transition-colors duration-200"
                >
                  Community Feed
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>24/7 Emergency Hotline</li>
              <li>support@maatricare.com</li>
              <li>Live Chat Support</li>
              <li>Help Center</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 MaatriCare. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button className="text-gray-400 hover:text-pink-400 transition-colors duration-200 text-sm">
              Privacy Policy
            </button>
            <button className="text-gray-400 hover:text-pink-400 transition-colors duration-200 text-sm">
              Terms of Service
            </button>
            <button className="text-gray-400 hover:text-pink-400 transition-colors duration-200 text-sm">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}