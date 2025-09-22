import { useNavigate } from "react-router-dom";

export default function Role() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 py-16 flex-grow">
        {/* Admin Card */}
        <div
          className="w-100 h-96 relative bg-white border border-gray-200 rounded-2xl shadow-md p-8 max-w-md text-center hover:shadow-lg transition 
          bg-[url('/images/5.svg')] bg-[length:100%_auto] bg-no-repeat bg-top text-white"
        >
          <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>
          <div className="relative z-10">
            <p className="text-lg mb-6">
              Record pre-pregnancy health data to assess potential risks and
              provide preventive guidance.
            </p>
            <button
              onClick={() => navigate("/pre-peg")}
              className="mt-20 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Pre-Delivery
            </button>
          </div>
        </div>

        {/* Apply Card */}
        <div
          className="w-100 h-96 relative bg-white border border-gray-200 rounded-2xl shadow-md p-8 max-w-md text-center hover:shadow-lg transition 
          bg-[url('/images/4.svg')] bg-cover bg-center text-white"
        >
          <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>
          <div className="relative z-10">
            <p className="text-lg mb-6">
              Record post-pregnancy outcomes to identify risks and provide
              targeted support.
            </p>
            <button
              onClick={() => navigate("/post-del")}
              className="mt-20 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition"
            >
              Post-Delivery
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
     {/* Footer */}
{/* Footer */}
<footer className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] text-gray-800 py-10 mt-8">
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
    {/* About Section */}
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-3">👩‍💻 Computer Didi</h2>
      <p className="text-sm leading-relaxed">
        We empower mothers and families with accessible digital tools to
        record, track, and analyze pregnancy and post-delivery health
        outcomes. Your health, our priority.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Quick Links</h3>
      <ul className="space-y-2 text-sm">
        <li>
          <button
            onClick={() => navigate("/pre-peg")}
            className="hover:text-[#FF9933]"
          >
            Pre-Delivery Form
          </button>
        </li>
        <li>
          <button
            onClick={() => navigate("/post-del")}
            className="hover:text-[#FF9933]"
          >
            Post-Delivery Form
          </button>
        </li>
        <li>
        
        </li>
      </ul>
    </div>

    {/* Contact */}
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact Us</h3>
      <p className="text-sm">📧 support@computerdidi.in</p>
      <p className="text-sm">📍 Chandigarh, India</p>
      <div className="flex gap-4 mt-3">
        <a href="#" className="hover:text-[#FF9933]">🌐 Website</a>
        <a href="#" className="hover:text-[#FF9933]">🐦 Twitter</a>
        <a href="#" className="hover:text-[#FF9933]">📘 Facebook</a>
      </div>
    </div>
  </div>

  <div className="mt-8 text-center text-xs text-gray-700">
    © {new Date().getFullYear()} Computer Didi. All rights reserved.
  </div>
</footer>    
</div>
  );
}