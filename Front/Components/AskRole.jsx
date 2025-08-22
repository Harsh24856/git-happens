import { useNavigate } from "react-router-dom";

export default function AskRole({ role, setRole }) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col md:flex-row justify-center items-center gap-8 py-16 bg-gray-50">
      {/* Doctor Card */}
      <div
        className="w-100 h-96 relative bg-white border border-gray-200 rounded-2xl shadow-md p-8 max-w-md text-center hover:shadow-lg transition 
                   bg-[url('../images/doc-bg.jpg')] 
                   bg-cover bg-center text-white"
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>

        {/* Content */}
        <div className="relative z-10">
          <button
            onClick={() => {
              setRole("doctor");
              navigate("/edit-resume");
            }}
            className="mt-32 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Apply for Doctor!
          </button>
        </div>
      </div>

      {/* Staff Card */}
      <div
        className="w-100 h-96 relative bg-white border border-gray-200 rounded-2xl shadow-md p-8 max-w-md text-center hover:shadow-lg transition 
                   bg-[url('../images/staff-bg.jpg')] 
                   bg-cover bg-center text-white"
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>

        {/* Content */}
        <div className="relative z-10">
          <button
            onClick={() => {
              setRole("staff");
              navigate("/edit-resume");
            }}
            className="mt-32 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition"
          >
            Apply for Technical Staff!
          </button>
        </div>
      </div>
    </div>
  );
}
