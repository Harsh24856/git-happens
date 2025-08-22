import {useNavigate} from "react-router-dom"
export default function Role() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col md:flex-row justify-center items-center gap-8 py-16 bg-gray-50">

      {/* Admin Card */}
      <div
        className="w-100 h-96 relative bg-white border border-gray-200 rounded-2xl shadow-md p-8 max-w-md text-center hover:shadow-lg transition 
                   bg-[url('../images/admin-bg.jpg')] 
                   bg-cover bg-center text-white"
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>

        {/* Content above overlay */}
        <div className="relative z-10">
          <p className="text-lg mb-6">
            Find the right medical professionals faster. Post jobs, review applications, 
            and connect with top talent in the healthcare industry.
          </p>
          <button onClick={() => navigate("/hire")} className="mt-20 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
            Hire Today!
          </button>
        </div>
      </div>

      {/* Apply Card */}
      <div
        className="w-100 h-96 relative bg-white border border-gray-200 rounded-2xl shadow-md p-8 max-w-md text-center hover:shadow-lg transition 
                   bg-[url('../images/apply-bg.jpeg')] 
                   bg-cover bg-center text-white"
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>

        {/* Content above overlay */}
        <div className="relative z-10">
          <p className="text-lg mb-6">
            Search and apply for opportunities across hospitals, clinics, and research institutions. 
            Build your profile and grow your medical career.
          </p>
          <button onClick= {()=> navigate("/apply")}className="mt-20 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition">
            Apply Today!
          </button>
        </div>
      </div>
    </div>
  );
}
